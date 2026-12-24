---
title: Fernwick Sculptural Seating
sourceUrl: https://www.houseofcorto.com
siteType: E-commerce
author: tole
tags: furniture, e-commerce, draggable-grid, editorial, sculptural
---

# Fernwick Sculptural Seating

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page, gallery-first furniture shop for a fictional maker, Fernwick, led
by the fictional designer Mara Ellison. The page is not a conventional
scrolling storefront: on desktop it is a fixed, full-viewport canvas that the
visitor pans across, with sculptural chairs and tables floating as labelled
image tiles over a warm cream ground, a huge two-line wordmark behind them,
and a minimal fixed navigation bar floating above everything.

## Goal

Recreate the feeling of wandering a quiet showroom floor. A visitor should
understand within seconds that Fernwick sells a small collection of eight
sculptural pieces — two tables and six seats — be able to drag or scroll the
tile field to explore them, open a menu, read a short studio note, and add a
piece to a bag that slides in as a drawer. Every product, person, place and
price in your build is fictional and invented for this exercise: Table
Bramble, Table Opal, Seat Wren, Seat Sorrel, Seat Mini Sorrel, Seat Ines,
Seat Embrace and Seat Heartwood, priced between €1,450 and €6,900.

## Rules

- Fictional content only. Use the invented brand, designer, product names and
  prices given here; do not copy any real brand, person or product name.
- Media is labelled placeholder boxes only: cream or beige rectangles with a
  small centred caption such as "Placeholder — Seat Wren, three-quarter
  view". No external images, no stock photography, no generated imagery.
- Links and emails use the reserved `.example` suffix only, for example
  `studio@fernwick.example` and `https://fernwick.example/collection`.
  Never link to a real shop, social profile or checkout.
- No consent or cookie banner of any kind. Nothing may ask the visitor to
  accept, reject or configure tracking.
- Colours come only from the measured palette in §1. Do not invent additional
  hex values; tints must be opacity variations of those seven colours.
- Type is specified by character, never by a proprietary family name. Use a
  locally available editorial serif for display and a clean sans for labels.
- Motion timings come only from §8A. Where §8A says "not recorded", choose a
  restrained implementation and label it as your own choice in a comment;
  never present an invented millisecond figure as measured.
- The bag is a visual drawer with fictional line items and a fictional
  subtotal. It must not process payment, collect card details or submit data.

# Replica Specification

## §1 Palette and type

Measured palette, seven values, used exactly as written:

- `#f2efe7` — warm cream; the page ground and the text colour on dark green.
- `#2b3e0d` — deep moss green; primary text and the wordmark.
- `#3e4f17` — mid moss; selection background and secondary headings.
- `#63692b` — olive; category labels and quiet accents.
- `#d8cfb6` — pale beige; placeholder fills and hairline dividers.
- `#521414` — oxblood; prices and the occasional emphatic detail.
- `#b98531` — ochre brass; tiny highlights, focus rings and bag count.

Text selection is cream `#f2efe7` on mid moss `#3e4f17`. The overall
impression is botanical and gallery-like: cream and beige dominate, moss
greens carry the typography, and oxblood and brass appear only in pinpoints.

Type character. Display: an elegant, high-contrast editorial serif with
delicate thin strokes, generous x-height and a slightly hand-finished feel,
set very large and tight — the wordmark runs to roughly 15vw with line-height
near 0.9, sentence case, letters close enough to feel carved rather than
typed. A handwritten-feeling italic accent may appear for single words inside
headlines, with wide side padding so its flourishes are never clipped.
Labels and navigation: a clean humanist sans, uppercase, letter-spacing
about 0.05rem, small — navigation around 0.75rem, tile captions around
0.5rem. Body copy, where it appears in the menu and studio note, is the same
sans at a comfortable reading size with 1.5 line-height. On desktop the root
font size scales with viewport width (1vw), so the whole composition grows
and shrinks like a poster; below the tablet breakpoint it locks to 1rem.

## §2 Fixed navigation bar

A fixed bar pinned to the top of the viewport, above all other layers,
transparent, with `mix-blend-mode: difference` so its lettering inverts
against whatever tile passes beneath it. The bar itself ignores pointer
events; only its links and buttons receive them. Layout is three zones:
left, a single "Collection" link; centre, the Fernwick wordmark link
returning to the top; right, "Studio" and "Contact" links plus a "Bag"
button with a count in parentheses, starting at (0). All labels are
uppercase sans. On narrower screens the left and right text links hide and a
"Menu" button appears instead, paired with a close control inside the
overlay. Hovering any nav link transitions its colour over 300ms with an
ease curve — this is the most reliably observed motion on the page, seen in
both desktop and mobile captures. Keep the bar slim, roughly 5rem tall,
with generous side padding aligned to the tile field's margin.

## §3 Full-viewport tile field (the hero)

The hero is the entire page. On desktop the body does not scroll
(`overflow: hidden`, overscroll behaviour disabled horizontally); instead a
100vh, full-width stage with hidden overflow holds a draggable inner grid.
The inner grid is two columns, sized to its content (`width: max-content`),
marked `will-change: transform`, and translated as the visitor drags with
the pointer or uses the wheel, so tiles drift past like objects on a long
table. Each tile is about 14vw wide and 25em tall, non-selectable, with the
image area filling the tile and a caption row beneath: category on the left
("Table" or "Seat", coloured olive `#63692b`), product name on the right,
both uppercase at about 0.5rem, space-between, with a small top margin and
hidden overflow so captions can rise into view. Tiles repeat the eight-piece
collection in a loose rhythm with empty spacer cells, so panning feels
endless rather than like a catalogue page. Behind the tiles, fixed and
centred, sits the giant two-line wordmark "Fernwick" over "Studio" in deep
moss, partially occluded by passing tiles. Placeholder boxes stand in for
product photography: beige fill, thin moss outline, centred caption naming
the piece and view. Initial states matter for the reveal: tile images start
scaled to 0 and caption lines start translated down by 100% inside their
clipped rows, then animate in on load. The exact per-tile reveal timing was
not isolated in capture, so §8A records it honestly; implement a staggered
scale-and-rise using the scripted duration range given there.

## §4 Product list strip

Along the bottom edge, a slim list strip summarises the collection as text:
each row pairs the category with the piece name — "Table — Bramble",
"Seat — Wren" and so on through all eight fictional pieces — in uppercase
sans, moss on cream, separated by beige hairlines. Hovering a row nudges it
and shifts its colour toward olive; clicking a row centres the matching tile
in the field (or, in a simpler build, highlights the tile with a brass
outline). This strip doubles as the accessible, keyboard-friendly index of
the collection: every piece reachable by dragging must also be reachable
here by tabbing. A grid variant of the list — five columns, 20px gaps and
padding, on a slightly deeper cream — may be offered behind a "Grid / List"
toggle; if you include the toggle, keep both views fictional and complete.

## §5 Menu overlay

The Menu button opens a full-screen cream overlay. Inside: large serif links
for Collection, Studio and Contact, each with a rolling-text hover (see §8A:
the visible label rolls up while a duplicate rises from below over 800ms),
a short studio paragraph — "Fernwick is the fictional workshop of Mara
Ellison in the invented town of Valbrume, shaping chairs and tables the way
gardeners shape hedges: slowly, and by eye." — and quiet footer links
labelled Legals, Instagram and LinkedIn, all pointing at `.example`
addresses. A "Close" control sits top-right. The overlay fades and its links
rise in sequence; the precise overlay timing was not recorded, so keep it
within the measured scripted range in §8A and do not claim otherwise.

## §6 Bag drawer

The Bag button opens a right-hand drawer over a dimmed stage. Header: "Bag"
with the item count. Empty state copy, fictional and plain: "Your bag is
empty." When a piece is added from a tile's "Add" button, the drawer lists
the piece name, a small placeholder thumbnail, quantity controls and a
fictional price; a subtotal row and a "Continue to checkout" button follow,
the button linking only to `https://fernwick.example/checkout` and labelled
in a way that makes clear no real purchase occurs. A "Remove" control sits
on each line. The Add button itself is a small pill with a background disc
that scales from 0 to 1 on hover over 500ms ease-out, while its label rolls
vertically over 800ms, matching the menu link treatment. Drawer slide timing
was not recorded; use a calm ease within the §8A range.

## §7 Studio note and footer

Because the desktop stage never scrolls, long-form content lives in the menu
overlay and in a compact footer reachable on smaller screens where normal
scrolling resumes. The footer repeats the wordmark, the fictional studio
address — "Atelier Fernwick, 14 Rue des Tilleuls, Valbrume" — the
`studio@fernwick.example` email, and the same Legals / Instagram / LinkedIn
placeholder links. Padding is generous (about 3.75rem vertical, 4.375rem
horizontal on desktop). Keep the tone spare: this is a gallery label, not a
marketing page. No newsletter form, no pop-up, no chat widget.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Anything not observed is "not recorded" and must not
be given an invented figure.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Navigation links | Colour change | 300ms | ease | Rendered capture, desktop and mobile; also stylesheet |
| Hover | Menu / text buttons | Label rolls up, duplicate rises from below | 800ms | ease | Measured stylesheet |
| Hover | Add-to-bag button label | Label rolls up, duplicate rises | 800ms | ease | Measured stylesheet |
| Hover | Add-to-bag button background | Disc scales 0 → 1 from centre | 500ms | ease-out | Measured stylesheet |
| Hover | Underline link line | Line sweeps in via margin shift | 700ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Measured stylesheet |
| Hover | Menu button | Colour change | 300ms | ease (stylesheet shorthand) | Measured stylesheet |
| Load | Tile images | Scale from 0 to full | not recorded per tile | not recorded | Initial state measured; scripted durations on the page span 300–2200ms |
| Load | Tile captions | Rise from translateY(100%) inside clipped row | not recorded per tile | not recorded | Initial state measured |
| Drag / wheel | Tile field | Whole grid translates, poster-like pan | not recorded | not recorded | Transform-driven; no fixed duration applies |
| Load / scroll | Scripted reveals generally | Fades, rises and scale-ins with staggers of roughly 20–300ms between siblings | 500–1800ms typical, up to 2200ms | power2.out, power2.inOut, power4.inOut and similar scripted curves | Script literals |
| Click | Menu overlay open/close | Fade with rising links | not recorded | not recorded | Not isolated in capture |
| Click | Bag drawer open/close | Slide from right | not recorded | not recorded | Not isolated in capture |

Notes. A continuously spinning 800ms linear loader exists in the underlying
stylesheet boilerplate; it is a loading artifact, not part of the design, and
must not be replicated as decoration. No consent-related motion exists to
replicate, and none may be added. Captures were taken at 1440×900 and
390×844; in both, the only rendered animation events were the 300ms
navigation colour transitions, so treat every other timing above at the
evidence level stated and no stronger.

## Responsive

Breakpoints at 991px, 767px and 479px. Above 991px: root font size is 1vw,
the body is locked and the tile field pans. At and below 991px: root font
size locks to 1rem, body overflow becomes visible and the page scrolls
normally, the side nav links hide behind the Menu button, and tiles widen
relative to the screen so roughly one piece dominates each view. At 767px
and 479px, captions stay legible at their small uppercase size, the list
strip stacks to a single column, the bag drawer takes the full width, and
footer padding contracts. Touch dragging of the field must not fight with
vertical page scroll on mobile: favour native scroll there and reserve
pointer-drag panning for fine pointers. Both a desktop (1440×900) and a
mobile (390×844) viewport were captured for this specification, so the
two extremes are observed; intermediate widths are interpolated from the
breakpoints above and should be sanity-checked rather than assumed perfect.

## What does not exist

- No cookie or consent banner, and no tracking configuration UI.
- No real products, prices, people, addresses or social accounts — every
  name and figure here is fictional, and links use `.example` only.
- No working checkout, payment fields, account login or order history.
- No newsletter pop-up, discount modal, chat widget or exit-intent overlay.
- No blog, journal, press page or search function.
- No decorative spinning loader; loading states, if needed, are a plain
  cream screen with the wordmark.
- No autoplay video or sound anywhere on the page.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one
script; no build step required). Structure: fixed nav, main stage containing
the wordmark and draggable tile grid, bottom list strip, menu overlay, bag
drawer, footer. Implement panning with pointer events and transform
translation, clamped so the field cannot be dragged entirely off-screen,
with a gentle inertia decay whose parameters are your own choice. Reveal
tiles on load from their measured initial states (image scale 0, caption
translated 100%) using a stagger inside the §8A scripted range. Wire the
list strip to highlight or centre tiles, the menu overlay with rolling
labels, and the bag drawer with fictional add/remove behaviour and a running
subtotal. Placeholder boxes carry captions and `role="img"` with descriptive
labels. Respect `prefers-reduced-motion` by disabling panning inertia,
reveals and rolling labels, showing final states immediately. Ensure full
keyboard access: nav, menu, list strip, add buttons and drawer controls all
focusable with a visible brass focus ring, and the drawer and overlay close
on Escape and return focus to their openers.

## Verify

- Palette audit: exactly the seven §1 hex values appear, nothing else.
- Navigation hover colour transition measures 300ms ease; rolling labels
  800ms; add-button disc 500ms ease-out; underline sweep 700ms with the
  stated cubic-bezier.
- Desktop at 1440×900: body does not scroll, field pans by drag and wheel,
  wordmark sits behind tiles, nav inverts over passing tiles.
- Mobile at 390×844: page scrolls, menu button replaces side links, drawer
  is full width, captions remain readable.
- All eight fictional pieces appear in both the tile field and the list
  strip with matching names, categories and fictional prices.
- No consent banner, no real brand or person names, no non-`.example`
  external links, no payment or data submission anywhere.
- Reduced-motion mode shows final states with no panning inertia.
- Keyboard-only pass reaches every piece and completes add-to-bag and
  drawer close without a pointer.
