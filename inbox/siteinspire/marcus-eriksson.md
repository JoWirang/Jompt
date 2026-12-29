---
title: "Soren Vale — Image, Film, Sound and Design"
sourceUrl: https://themarcus.com
siteType: "Portfolio"
author: tole
tags: portfolio, artist, media-grid, dark-mode, minimal
category: "Portfolio"
style: "Minimal editorial media grid"
---

# Soren Vale — Image, Film, Sound and Design

## Role

You are a front-end developer and interaction designer building a single-page artist portfolio. The page is deliberately almost empty of text: a huge fixed wordmark, a very long scrolling wall of images and film stills, two small corner controls, and one full-screen information overlay. Everything else — navigation menus, project lists, captions, footers — is absent by design, and that absence is the point. Build it as one self-contained page with placeholder media, working theme switching, a working information overlay, and the scroll and hover behaviours specified below.

## Goal

Recreate the feeling of walking into a dark gallery where the artist's name is projected on the far wall and the work itself fills the floor. A visitor should understand within two seconds whose page this is, then spend their time scrolling through a dense, edge-to-edge mosaic of photographs and moving-image stills. The only actions offered are: open the information overlay, switch between dark and light themes, scroll, and tap or click a media card. Contact happens through one pill-shaped email link inside the overlay. There is no other conversion goal, no shop, no newsletter, and no list of services.

## Rules

- One page only. Do not add routes, a header navigation bar, a footer, project detail pages, or an about section in the normal flow.
- All copy, names, places, and media are fictional placeholders. The artist is "Soren Vale", a multidisciplinary artist based in the invented harbour town of Port Lumen. The contact address is `studio@sorenvale.example` and any other link uses a `.example` address.
- Media are labelled placeholder boxes (for example "Placeholder — coastal photograph, portrait crop"), never hot-linked real photography. Each placeholder fills its card completely with a cover crop.
- No cookie banner, consent dialog, newsletter popup, chat widget, or announcement bar of any kind.
- The two corner controls and the overlay must work with keyboard alone: visible focus outlines, correct expanded/collapsed state announcements, Escape closes the overlay, and focus returns to the button that opened it.
- Respect `prefers-reduced-motion`: when it is set, transitions and animations become effectively instant and the scroll-linked logo fade is removed.
- Respect `prefers-color-scheme` on first visit, then remember the visitor's manual theme choice.
- Do not invent motion timings. Use exactly the durations and easings in the motion table; anything marked "not recorded" must stay simple and unanimated or use the nearest specified pattern without claiming a measured value.

# Replica Specification

## §1 Palette and type

The palette is a strict monochrome with one electric accent. Measured values, and the only hex values to use, are:

- Near-black background (dark theme): `#1d1d1d`
- Pale grey foreground (dark theme) and background (light theme): `#e0e0e0`
- Mid grey secondary tone: `#787878`
- Lighter grey surface tone: `#9b9b9b`
- Pure black for the strongest contrast moments: `#000`
- Pure white for the difference-blend controls and hover pointer: `#fff`
- Electric green accent, used sparingly in the dark theme for the optional colour mode: `#00ff52`

The two themes are exact inversions of each other. In the dark theme the page background is the near-black and text, the wordmark, and the overlay background are the pale grey. In the light theme the background becomes the pale grey and the foreground becomes the near-black. The two mid greys swap roles between themes as secondary and surface tones. The accent is electric green in the dark theme and a saturated pure blue in the light theme; describe that blue in words rather than adding another hex value. Hairlines are the foreground colour at roughly one-fifth opacity in the dark theme and just under half opacity in the light theme. While media loads, cards show a soft diagonal gradient between two close dark greys in the dark theme, and between two close pale greys in the light theme.

Typography is a neutral grotesque sans-serif throughout — the character of a clean neo-grotesque with tight letter-spacing (about -0.6px on large text, -0.025em on the overlay statement), weights 400, 500, and 700 only. A monospace is reserved for tiny technical labels if any are needed; the visible page barely uses text at all. The one large statement inside the overlay is bold, tightly leaded (line-height about 1.02), balanced across lines, and sized fluidly between 28px and 77px. The contact pill label is 16px bold. There are no serifs, no display faces, and no uppercase kickers anywhere.

Corner radius is 12px on media cards, except where a card touches the viewport edge, where the touching corners become square so the mosaic feels cut by the screen itself. Controls are circular or pill-shaped. Shadows are essentially absent; depth comes from inversion, blend modes, and layering, not elevation.

## §2 First viewport — the wordmark

The first screen is mostly empty. Centred horizontally and vertically, fixed in place so it does not scroll away, sits an enormous wordmark for "Soren Vale Studio": a solid silhouette lettering block, rendered in the foreground colour as a mask-like shape, about 76vw wide up to a maximum of 976px, with an aspect ratio of roughly 976 by 385. It is non-interactive — pointer events pass through it — and it cannot be selected. For accessibility it carries a screen-reader-only heading with the studio name.

The page reserves almost a full viewport of height before the media grid begins: the top padding is the viewport height minus a peek of between 140px and 220px, so the top row of media cards is just visible as a strip along the bottom edge of the first screen, inviting the scroll. The background behind the wordmark is the plain theme background with no gradient, pattern, or hero image.

As the visitor scrolls, the wordmark fades out in proportion to scroll progress, ending at roughly one-sixth of its original opacity rather than disappearing completely, so a ghost of the name remains behind the media wall. This fade is scroll-linked, not time-based; its exact scroll distance mapping is not recorded, so tie it smoothly to the first viewport-height of scrolling.

## §3 Corner controls

Two fixed controls, each a 44px square hit area with a 24px icon, sit in opposite corners and use `mix-blend-mode: difference` in white, so they invert automatically over any media passing beneath them.

Top-right is the information toggle: two horizontal bars, each 24px wide and 2.5px tall with fully rounded ends, stacked with a 6px gap. It is labelled "Open information" for assistive technology and announces its expanded state. When the overlay opens, the two bars rotate into an X: the top bar moves down 4.25px and rotates 45 degrees, the bottom bar moves up 4.25px and rotates -45 degrees.

Bottom-left is the theme toggle: a circle outline, half filled, like a contrast symbol. In the dark theme the icon is rotated 180 degrees relative to the light theme, and switching themes animates that rotation. Its label names the theme it will switch to, for example "Use light theme".

Both controls sit 22px from their respective edges on desktop. They remain fixed and usable at every scroll position, including while the information overlay is open, where the information toggle becomes the close control.

## §4 The media wall

Below the first viewport the page becomes one continuous editorial mosaic of media cards, many screens tall — on desktop roughly ten viewport heights of scrolling, and even longer on a phone. Cards are absolutely positioned in an irregular editorial layout rather than a uniform grid: mixed portrait, landscape, and square crops, varying widths, occasional near-full-width pieces, tight gutters, and rows that interlock like a masonry wall. Build at least forty placeholder cards so the scroll genuinely feels long; more is better. A sensible fictional mix is coastal photographs, studio portraits, film stills, album artwork, typographic posters, and short looping motion pieces, each placeholder labelled with its kind and crop.

Each card is a button-like element with a 12px radius, clipped contents, and cover-cropped media filling the whole card. Cards touching the left or right edge of the viewport lose the radius on that side; cards at the very top of the wall are square along their top edge. Before a card's media is ready it shows the loading gradient described in §1; when ready, the media fades in (see the motion table) with a small stagger between neighbouring cards. Cards are focusable, and a focused card shows a 3px outline inset by 3px so it hugs the card edge.

There are no captions, titles, dates, categories, or hover labels on cards. The work is presented without explanation. Clicking a card is the zoom-in affordance (see §5); a full media viewer is out of scope for this replica — if you wire the click at all, a simple enlarged placeholder view with a close control is enough, and its opening animation is not recorded, so keep it plain.

## §5 Custom hover pointer

On devices with a fine pointer and hover, the native cursor is hidden over media cards and replaced by a small custom pointer that follows the mouse: a 28px difference-blend white glyph, centred on the cursor, non-interactive. Over a card it shows a magnifier with a plus sign (zoom in). The glyph set also includes a magnifier with a minus sign (zoom out), a nine-dot grid (return to grid), and left/right chevrons (previous/next), intended for an enlarged media view; implement at least the zoom-in state over cards and reuse the others if you build the enlarged view. The pointer fades in and out quickly as it enters and leaves card areas. On touch devices there is no custom pointer and cards simply respond to taps.

## §6 Information overlay

Opening the information toggle reveals a full-screen overlay in the inverted theme colours: in the dark theme a pale grey sheet with near-black text, and vice versa in the light theme. The sheet does not fade; it is revealed by a clip-path wipe from the top, expanding downward until it covers the screen, and it wipes away in reverse when closed. While closed it is hidden, inert, and unreachable by keyboard.

Centred in the overlay is a single bold statement, maximum width about 900px and roughly 22 characters per line, balanced and centre-aligned: "Soren Vale is a multidisciplinary artist based in Port Lumen." A second short line may follow in italic, for example "Image, film, sound and design." Beneath the statement, with a generous gap of 32px to 60px, sits the contact pill: at least 48px tall, fully rounded, padded 24px horizontally, filled with the overlay's ink colour and labelled "Contact" in the overlay's background colour, linking to `mailto:studio@sorenvale.example`. On hover or focus the pill fill softens toward the background colour.

The statement and pill start slightly raised and transparent, then settle down into place and fade in shortly after the sheet begins its wipe, the pill a beat after the statement (exact delays are in the motion table). Closing reverses the wipe; the corner toggle remains visible above the sheet throughout, its bars already crossed into an X.

## §7 Theme behaviour

The theme toggle flips the whole page between the dark and light palettes in §1: background, foreground, wordmark, overlay inversion, loading gradients, and hairlines all swap together. The initial theme follows the operating system preference; after a manual toggle, the choice is remembered for the next visit. The half-filled circle icon rotates 180 degrees as part of the switch. No other layout changes between themes — positions, sizes, and the media wall are identical.

## §8A Motion Table

Evidence priority: rendered observation first, then measured stylesheet values, then script literals. Durations below are the measured values; anything not observed is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Media becomes ready (load and scroll) | Card image or poster | Opacity 0 to 1 fade-in | 420ms | ease; staggered delays observed from 0ms to 192ms between neighbouring cards |
| Hover over a card (fine pointer) | Card media | Filter transition (subtle tonal shift) | 160ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Pointer enters/leaves a card | Custom hover pointer glyph | Opacity fade in/out | 80ms | linear |
| Click information toggle | Toggle bars | Bars translate 4.25px toward centre and rotate to ±45deg forming an X (reverse on close) | 220ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Click information toggle | Overlay sheet | Clip-path wipe, inset bottom 100% to 0 (reverse on close), visibility toggles at the ends | 560ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Overlay opening | Statement text | Opacity 0 to 1 and translateY from -42px to 0 | 320ms | cubic-bezier(0.22, 0.61, 0.36, 1); 150ms delay |
| Overlay opening | Contact pill | Opacity 0 to 1 and translateY from -42px to 0 | 320ms | cubic-bezier(0.22, 0.61, 0.36, 1); 220ms delay |
| Hover/focus on contact pill | Pill background | Fill softens toward overlay background | 180ms | ease |
| Click theme toggle | Theme icon | Rotate 180deg | 320ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Scrolling | Fixed wordmark | Opacity falls from 1 to about 0.17 in proportion to scroll | not recorded (scroll-linked) | linear with scroll position |
| Click a media card | Enlarged media view | Opening/closing animation | not recorded | not recorded |
| Page load | Wordmark and controls entrance | Any intro animation | not recorded | not recorded |
| Theme switch | Page colours | Colour cross-fade, if any | not recorded | not recorded |

Under `prefers-reduced-motion`, all of the above transitions and animations are reduced to effectively instant, and the scroll-linked wordmark fade is removed.

## Responsive

Two viewports were measured: a desktop viewport of 1440 by 900 and a phone viewport of 390 by 844. Behaviour at other sizes is inferred from the fluid values in the stylesheet, not directly verified, so treat intermediate widths as extrapolation.

On desktop the wordmark is 76vw wide up to 976px, controls are 44px with 24px icons set 22px from the edges, the overlay statement scales up to 77px, and the media wall runs to roughly ten viewport heights. On the phone the wordmark widens to 84vw, controls shrink to 40px and sit 14px from the edges, aligned to the wordmark's outer edges rather than the screen edges, the overlay gains extra top padding (72px) so the statement clears the toggle, the statement is capped around 50px at about 18 characters per line, and the media wall becomes a narrower, taller mosaic — roughly fifteen viewport heights — with cards in one-to-two-column arrangements and edge cards square on the touching side. The custom hover pointer does not appear on touch devices. The first-viewport peek of the media wall and the fixed wordmark behaviour are the same at both sizes.

## What does not exist

- No navigation menu, page links, or footer.
- No project titles, captions, dates, categories, filters, or search.
- No hero headline, subheading, call-to-action button, or scroll indicator in the first viewport — only the wordmark and the peek of media.
- No about section, biography, client list, services list, or pricing in the page flow; the single overlay statement is the entire text content besides the contact pill.
- No social links, newsletter form, contact form, map, or address block.
- No cookie or consent banner, popup, toast, or chat widget.
- No visible scrollbar styling requirement, loading screen, or percentage counter; media simply fades in card by card.
- No sound, autoplay audio, or music player controls on this page.

## Build

Build a single self-contained page. Structure: a main region containing the custom pointer element, the two fixed corner buttons, the overlay navigation region, the fixed wordmark heading with screen-reader-only text, and the media wall section. Generate the placeholder cards from a small data list of fictional media kinds and aspect ratios, position them in an irregular editorial mosaic (a masonry-style layout with mixed spans is an acceptable approximation of absolute positioning), and reveal each card's placeholder with the staggered 420ms fade as it enters the viewport. Implement the overlay with the clip-path wipe, staggered statement and pill, Escape-to-close, focus return, and inert-when-closed behaviour. Implement the theme toggle with system-preference detection and remembered choice. Implement the difference-blend corner controls and, for fine pointers, the custom zoom pointer over cards with the native cursor hidden there. Honour reduced-motion throughout. All media are labelled placeholder boxes; all names, places, and addresses are the fictional ones given in the Rules.

## Verify

- First load shows only the centred wordmark, the two corner controls, and a strip of media peeking at the bottom; no other text or chrome is visible.
- Scrolling reveals a long mosaic of at least forty placeholder cards with mixed crops, 12px radii, square corners where cards touch the screen edge, and staggered fade-ins; the wordmark ghosts down to faint opacity behind the wall.
- The information toggle morphs into an X, the inverted overlay wipes down over 560ms, the statement and contact pill settle in with their delays, Escape and the toggle both close it, and keyboard focus is never trapped in the closed overlay.
- The theme toggle inverts the entire palette, rotates its icon, and the choice survives a reload; a first visit follows the system preference.
- On a desktop browser, hovering a card hides the native cursor and shows the difference-blend magnifier pointer fading in over 80ms; on a phone there is no custom pointer and the layout matches the small-viewport description.
- With reduced motion enabled, overlay, toggle, and card reveals are effectively instant and the wordmark does not fade with scroll.
- No cookie banner, popup, footer, navigation, captions, or real brand names, domains, or email addresses appear anywhere; the only contact address ends in `.example`.
