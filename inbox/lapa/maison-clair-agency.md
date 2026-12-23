---
title: Maison Clair — Agency for the Art of Living
sourceUrl: https://gaelleperrin.com/
siteType: Agency & Studio
author: tole
tags: agency, hospitality, editorial, scroll, portfolio
---

# Maison Clair — Agency for the Art of Living

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page agency website as a faithful, self-contained replica. The fictional
agency is **Maison Clair**, a communications consultancy for hotels, travel
destinations, guest houses and makers of beautiful places to stay. Everything
you need is specified below: layout, copy, palette, type character, section
order, scroll choreography and hover behaviour. Build it as one polished page,
not as a generic template with the same colours.

## Goal

Recreate the feeling of a quiet, confident, editorial agency homepage: a vast
white hero with an oversized uppercase serif headline and three floating
photographs at the edges; a full-height vision panel over a landscape image;
seven numbered services that stack and pin as you scroll; a client index that
opens from a clipped inset frame into a full-screen list where hovering one
name dims all the others and summons three scattered photographs; a contact
invitation; and a closing panel for the agency's own travel journal above a
minimal footer. Motion is slow, soft and expensive-feeling — long exponential
eases, scrubbed parallax, pinned stacking — never bouncy or playful.

## Rules

- One page only. No routing, no extra pages, no invented navigation menu.
- All copy below is fictional and final. Use it verbatim; do not substitute
  real company names, real client names, real people or real contact details.
- Email and links use `.example` addresses only, for example
  `hello@maisonclair.example`. Never link to a real external site.
- Every photograph is a labelled placeholder box (a coloured panel with a
  short caption such as "Placeholder — coastal hotel terrace, portrait crop").
  Do not hotlink stock photography and do not draw fake photographs.
- No cookie banner, consent bar, newsletter pop-up, chat widget, preloader
  screen or modal of any kind.
- Colours come only from the measured palette in §1. Do not add gradients,
  shadows with colour, or extra accent hues.
- Type is specified by character, not by brand name: an elegant high-contrast
  serif for display, a clean neutral sans for body and labels.
- Almost everything is uppercase. Keep that discipline; it is the site's
  signature.
- Respect `prefers-reduced-motion`: pinned stacking, parallax and split-text
  reveals become simple fades or static layout.
- Timings in §8A are measured. Use them exactly; where a row says
  "not recorded", do not invent a number — use a tasteful default and move on.

# Replica Specification

## §1 Palette and type

Measured palette (the page itself is overwhelmingly white, black and warm
off-white; the remaining tokens are defined in the system and used sparingly
or not at all on this page — keep them available, do not force them in):

| Token | Hex | Use |
|---|---|---|
| Paper white | #FFFFFF | Page background, section panels |
| Ink black | #000000 | Headlines, body text, logo mark, image placeholders |
| Warm off-white | #F3EEE5 | Hairline dividers between service rows, text-selection wash |
| Soft black | #101010 | Reserved near-black token |
| Dark olive | #28352C | Reserved deep-green token |
| Soft stone | #88837C | Reserved muted taupe token |
| Bold red | #BD2F1D | Reserved accent token; not a visible feature of this page |

Text selection uses the warm off-white at roughly two-thirds opacity with no
text shadow. There are no drop shadows, no coloured borders and almost no
border radius: the only recurring radius is a barely-there 0.16rem on the
full-height image panels. Everything else is square-cornered.

Type character:

- **Display serif** — an elegant, editorial serif with moderate contrast,
  used at weight 400 only, always uppercase, tight line-height around 1.04
  and letter-spacing around -0.008em to -0.02em. It carries the hero
  headline, section titles, service titles and client names.
- **Content sans** — a plain, neutral grotesque sans at weight 400, uppercase
  for labels, intros and descriptions, line-height around 1.6 for running
  text and letter-spacing around -0.02em.
- Fluid sizes, viewport-driven with floors: extra-large display
  `clamp(2.48rem, 7.407vw, 7.407vw)`; large display
  `clamp(2rem, 3.704vw, 3.704vw)`; medium `clamp(1.5rem, 1.587vw, 1.587vw)`;
  regular label text `clamp(0.75rem, 0.926vw, 0.926vw)`. A base spacing unit of
  `clamp(1rem, 1.058vw, 1.058vw)` drives the padding scale.
- The scrollbar is hidden. Font smoothing is antialiased. The page scrolls
  with a smoothed, eased scroll feel (see §8A).

## Header

A fixed header spans the full width at the very top, above everything, but it
contains almost nothing: a single small logo mark, roughly
`clamp(2rem, 3.175vw, 3.175vw)` wide, sitting in a nav row padded by about
1.587vw vertically. The mark is a compact black monogram-like SVG shape —
draw a simple fictional "MC" ligature or an abstract arch-and-sun mark in ink
black. There are no menu links, no burger, no language switcher in the
header. The header layer itself does not block scrolling or clicks on the
content beneath it. The logo mark is animated: it plays a short drawn-line
sequence on load, then scrubs backwards/forwards in step with hero scroll
(see §8A). If you cannot reproduce a frame-scrubbed logo, a static mark that
subtly rotates or fades with hero scroll progress is an acceptable stand-in,
but keep it black, small and alone.

## Hero

The hero is a tall white section with very generous vertical padding —
about 13.228vw top and bottom, never less than 14rem — so the headline
floats in a large empty field. Content is centre-aligned in a column above
the imagery layer.

Headline (display serif, extra-large size, uppercase, centred, four lines):

> AGENCY FOR
> THE CREATORS
> OF THE ART
> OF LIVING.

Beneath it, with a large gap (about 4.233vw), a centred intro paragraph in
small uppercase sans, constrained to a narrow measure with side padding:

> Maison Clair is a consultancy for development and communication in travel,
> the art of living and hospitality. Founded in 2009, our agency brings more
> than fifteen years of experience supporting creators of places to live,
> destinations and makers of memorable addresses.

Three portrait photographs float absolutely at the edges of the hero, behind
the text, pointer-events disabled, each an overflow-hidden frame with a
labelled placeholder inside:

1. Small frame, about 11.905vw wide × 14.815vw tall, near the top-left,
   inset 0.75rem from the left edge, top around 7.937vw.
2. Large frame, about 23.677vw wide × 28.704vw tall, on the right edge
   (0.75rem inset), top around 31.746vw — the dominant image.
3. Medium frame, about 18.849vw wide × 23.81vw tall, lower-left, left around
   9.259vw, top around 61.524vw (with a tall minimum so it never collides
   with the headline on short screens).

Placeholder captions: "Placeholder — island coastline, portrait crop",
"Placeholder — villa pool at dusk, portrait crop", "Placeholder — garden
courtyard breakfast, portrait crop". On entrance the headline characters rise
line by line, the intro lines fade up, and the three frames rise and fade in
(see §8A). On scroll, the frames parallax upward at different rates — the
large right frame travels furthest.

## Vision panel

A full-height panel (minimum height: viewport height minus 1.5rem) with
0.75rem side padding. Inside, a white-backed frame with the small 0.16rem
radius and hidden overflow fills the panel. A landscape placeholder image
("Placeholder — misty valley road, landscape crop") covers the frame as a
background layer that parallaxes vertically as the panel crosses the
viewport. Centred over it sits a narrow white content card, about 29.101vw
wide (minimum 21rem), padded generously, centre-aligned:

Title (display serif, large, uppercase): **OUR VISION**

Body (small uppercase sans, two paragraphs):

> Pathfinders for new projects, we help our clients bring their expertise in
> the art of living — and in creating houses made to be lived in — into the
> light.
>
> Our travelling soul leads us to help destinations, houses of travel and
> know-how from here and elsewhere shine. We believe in the power of
> authentic stories and clear words to strengthen our clients' reputation
> and image.

The card must read as a calm white island over photography, not as a modal:
no shadow, no border, square corners.

## Services — seven stacked rows

A white section, minimum height one viewport, padded 0.75em, containing seven
service rows. Each row is a full-width white panel with a 1px warm off-white
top hairline, generous vertical padding (about eight spacing units below,
two above), and a two-part layout: on the left, a number and title; on the
right, a description column about 47.619vw wide (minimum 23.75em) in small
uppercase sans. Titles are display serif, large, uppercase, wrapping to two
or three lines. Numbers are small uppercase sans above or beside the title.

The seven fictionalised services, in order:

01. **Brand identity creation** — "We design brand identities that match our
    clients' values."
02. **Communication and development strategy** — "We work in close
    collaboration with our clients to build tailor-made strategies."
03. **Editorial creation** — "We produce content that strengthens our
    clients' presence, online and offline."
04. **Experiences and products** — "We help our clients design experiences,
    services and thoughtful touches rooted in their territory, offering
    everyone another way to travel."
05. **Public relations, press and influence** — "We set up campaigns that
    draw the attention of media and creators."
06. **Digital communication** — "We manage online communication, from
    content creation to media buying."
07. **Partnerships** — "We seek strategic partnerships that strengthen our
    clients' position in the market."

Scroll behaviour is the point of this section: each row pins at the top of
the viewport with a small cumulative offset (each successive row stops
slightly lower than the previous, by a step of max(80px, 5.291vw)), so the
rows stack like sheets of paper, each new row sliding over the last while a
sliver of every earlier row remains visible at the top. No fade, no scale —
pure pinned stacking, scrubbed to scroll.

## Client index — clipped frame, hover constellation

This is the showpiece. A section exactly one viewport tall, padded 0.75em,
white background, raised above neighbouring sections. It begins clipped to
an inset rectangle — clip-path polygon(5% 10%, 95% 10%, 95% 90%, 5% 90%) —
and as the user scrolls, the clip expands to the full frame
polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%) while the inner content
translates upward through the pinned frame, so the client list scrolls
inside a stationary window. The inner frame has the 0.16rem radius and
hidden overflow.

Inside, first an intro block (about 80vh tall, pushed down with top margin
and padding), centre-aligned:

> We give particular importance to brand content, creating authentic
> messages for our clients.

Then fourteen client rows. Each row: client name in large uppercase display
serif on the left, and a small uppercase sans descriptor of services beneath
or beside it. Rows are separated by space, not rules. The whole row is a
link (to a `.example` address) with the underline treatment from §8A.
Fictional clients and descriptors:

1. **The Linden Priory** — Communication counsel, press relations and influence
2. **Northwind Voyages** — Reputation development, press relations
3. **Lagoon Tourism Board** — Communication counsel, press relations and influence
4. **Coral Bay Retreat** — Communication counsel, press relations and influence
5. **The Fern Estate** — Press relations and influence
6. **Palm Cove Boutique Hotel** — Reputation development, press relations and influence
7. **Harbourlight Hotels** — Communication counsel and press relations, influence
8. **Villa Nova Stays** — Press relations, influence, reputation strategy
9. **The Douar Gardens** — Press relations, influence, reputation strategy
10. **Slow Roads Travel** — Communication and development strategy counsel
11. **Square Acre Studio** — Press strategy counsel and reputation development
12. **The Old Mill Domain** — Press relations and influence
13. **Linen & Salt** — Communication counsel, reputation development
14. **Starfield Camp** — Defining and running a national communication strategy; social media, press relations and influence

Hover behaviour (desktop, pointer only): entering a client row dims every
other row to 16% opacity while the hovered row stays fully opaque and rises
above the rest; simultaneously three portrait placeholder photographs fade
in at scattered, randomised positions around the row — one to the upper
left, one near centre, one to the right, each roughly 10.582vw wide ×
12.566vw tall, overflow hidden, pointer-events disabled. Leaving the row
restores all rows to full opacity and fades the photographs out. Each
client owns three placeholder captions in the spirit of "Placeholder —
hotel pool, portrait crop", "Placeholder — suite interior, portrait crop",
"Placeholder — coastline at dawn, portrait crop", varied per client. On
touch devices there is no hover constellation; rows simply remain fully
opaque and tappable.

After the client list, still inside the translating inner content, a contact
block centre-aligned:

> At Maison Clair, we are dedicated to helping our clients reach their
> goals of reputation and image. Contact us to discuss how we can work
> together to strengthen your brand.

Followed by two underlined links in small uppercase sans:
`hello@maisonclair.example` and `+00 1 00 00 00 00`.

## Journal panel and footer

A final full-height panel built exactly like the vision panel: 0.75rem side
padding, radiused overflow-hidden frame, parallaxing landscape placeholder
background ("Placeholder — harbour town rooftops, landscape crop"), and a
centred white card about 29.101vw wide. Card content:

Title (display serif, large, uppercase): **SLOW DEPARTURES**
Subtitle (small uppercase sans): **by Maison Clair**

> Passionate about grand journeys and nearby escapes alike, we created,
> with our friend the editor of a well-known travel guide, the journal
> Slow Departures, where we share places that inspire us — guest houses,
> charming hotels and houses to rent that are respectful, independent and
> full of character.
>
> Happy travels!

The whole card area links to `https://journal.maisonclair.example`.

Footer: a simple relative bar with 0.75em padding and a full-width nav row
of small uppercase sans items spread apart: "English version" (underlined
link), "©2026 Maison Clair", the email and phone as underlined links, and
"Instagram" / "LinkedIn" as underlined links to `.example` addresses. No
columns, no sitemap, no legal wall of text.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Rows marked "script literal" were read from the site's
own code but are driven by a script animation loop, so they do not appear as
stylesheet transitions; rows marked "rendered" were observed live in both
desktop (1440×900) and mobile (390×844) captures. Scrubbed rows have no
fixed millisecond duration — their progress is bound to scroll position, so
duration is honestly "not recorded" as a time value.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline characters (split into lines/words/chars) | Rise from y 115% to y 4%, staggered per character | 1240ms, stagger 10ms | expo.out | Script literal |
| 2 | Page load, offset 400ms into the intro timeline | Hero intro paragraph lines | Fade in and rise from y 40px to 0, staggered per line | 1240ms, stagger 32ms | expo.out | Script literal |
| 3 | Page load | Three floating hero image frames | Fade in and rise from y 200px to 0, staggered | 2000ms, stagger 160ms | expo.out | Script literal |
| 4 | Scroll through hero (scrub) | Floating hero frames | Parallax upward: large right frame to yPercent -48, the other two to yPercent -32 | Scrubbed — ms not recorded | none (linear with scroll) | Script literal |
| 5 | Scroll through hero (scrub) | Header logo mark | Drawn-line animation scrubs with hero progress (frame = (1 − progress) × total frames) | Scrubbed — ms not recorded | none | Script literal |
| 6 | Image finishes loading | Black placeholder covering each image frame | Fades to opacity 0 after a delay, revealing the image | 400ms, delay 240ms | ease | Rendered + stylesheet |
| 7 | Hover / focus on any underlined link | Link underline (::after, 1px, full width) | Scales from scaleX 0 (origin right) to scaleX 1 (origin left); reversed variant rests at scaleX 1 and collapses to 0 on hover | 1200ms | cubic-bezier(0.86, 0, 0.07, 1) | Rendered + stylesheet |
| 8 | Scroll through services (scrub, pinned) | Seven service rows | Each row pins with cumulative top offset step max(80px, 5.291vw); rows stack like sheets | Scrubbed — ms not recorded | none | Script literal |
| 9 | Scroll into client index (scrub, pinned) | Client section frame | Clip-path expands from polygon(5% 10%, 95% 10%, 95% 90%, 5% 90%) to full frame, in the first 16% of the pinned timeline | Scrubbed — ms not recorded | none | Script literal |
| 10 | Continued scroll (scrub, pinned) | Client list inner content | Translates upward by (inner height − frame height) inside the stationary clipped frame | Scrubbed — ms not recorded | none | Script literal |
| 11 | Hover a client row | All client rows | Hovered row to opacity 1, every other row dims to opacity 0.16 | 400ms | Default script ease — name not recorded | Script literal |
| 12 | Hover a client row | Three scattered photographs for that client | Fade to opacity 1 after a short delay, at randomised offsets around the row | 1200ms, delay 80ms | Default script ease — name not recorded | Script literal |
| 13 | Pointer leaves client row | Rows and photographs | Rows restore to opacity 1; photographs fade out | Rows 400ms; photographs 720ms | Default script ease — name not recorded | Script literal |
| 14 | Scroll across vision / journal panels (scrub) | Panel background image layer | Parallax to yPercent 32 as panel travels from viewport bottom to top | Scrubbed — ms not recorded | none | Script literal |
| 15 | Any scroll | Whole page | Smoothed scrolling: eased wheel/touch with lerp 0.1 and a 1000ms smoothing duration parameter | 1000ms parameter, lerp 0.1 | — | Script literal |
| 16 | Page transition (if implemented) | Page container | Outgoing fades to opacity 0, incoming fades from opacity 0 | Not recorded | Not recorded | Script literal (no timing values) |

Notes: there are no stylesheet keyframe animations on this page at all —
every looping or ambient effect is absent; motion is entrance, hover and
scroll-scrub only. The underline transition (row 7) and placeholder fade
(row 6) are the only stylesheet transitions, and both were observed
rendered at exactly the values above. Do not add marquee loops, pulsing
badges, cursor followers or magnetic buttons; none exist here.

## Responsive

Breakpoints in the stylesheet are max-width queries at 90rem, 80rem, 64rem,
48rem and 32rem. Verified behaviour comes from two rendered viewports —
desktop 1440×900 and mobile 390×844 — plus the stylesheet rules; intermediate
widths were not separately rendered, so treat the steps between as
interpolation of the fluid sizes rather than observed states.

- Fluid type and spacing do most of the work: display sizes shrink with
  viewport width down to their rem floors, so the hero headline remains
  huge but never overflows on a phone.
- At and below 48rem: service rows stack vertically (title block above
  description, description column becomes full width); the vision and
  journal panels drop their forced full-height minimum and their white
  cards widen to a minimum of 18rem; centre alignment helpers switch on
  for small screens.
- Hero floating frames keep their absolute corner positions with
  viewport-relative sizes; on mobile they sit closer to the edges and the
  headline column stays above them. Keep pointer-events disabled so they
  never block text selection or taps.
- The client index keeps its pinned, clipped, inner-scroll behaviour on
  mobile; hover dimming and the photograph constellation simply never
  trigger without a pointer. Client names wrap rather than shrink below
  the large-display floor.
- Header stays a lone logo mark at every width. Footer items wrap onto
  multiple lines on narrow screens, still small uppercase sans.
- Page height is long (roughly ten thousand pixels at desktop width,
  somewhat less on mobile) because of the pinned sections; that length is
  intentional and comes from scroll distance, not from extra content.

## What does not exist

- No navigation menu, burger icon, sidebar or mega-menu.
- No cookie or consent banner, no pop-ups, no chat widget, no newsletter
  form, no contact form (contact is email and phone links only).
- No pricing, no case-study pages, no blog index, no team grid, no
  testimonials, no statistics counters, no client logo wall (clients are a
  typographic list, not logos).
- No video, no audio, no canvas hero, no WebGL, no custom cursor.
- No dark mode, no theme toggle, no search.
- No buttons in the usual sense: every call to action is an underlined
  text link.
- No shadows, gradients, rounded cards or coloured section backgrounds;
  sections are white, imagery provides all colour.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one
script; a scroll-animation library with pinning/scrubbing and a text
splitter are appropriate tools, or hand-rolled equivalents with
IntersectionObserver and requestAnimationFrame). Structure:

1. Fixed header with logo mark.
2. Hero section: centred headline and intro above three absolute frames.
3. Vision panel: parallax background, centred white card.
4. Services: seven rows with pinned stacking.
5. Client index: pinned clipped frame, translating inner list, hover
   constellation, contact block at the end of the inner scroll.
6. Journal panel mirroring the vision panel.
7. Footer nav row.

Implementation details that matter: split the hero headline into characters
with overflow-hidden line wrappers so the rise is masked; set initial states
(headline chars y 115%, intro lines opacity 0 / y 40px, hero frames opacity
0 / y 200px) before first paint to avoid a flash; give every image frame a
black placeholder layer that fades out 240ms after load over 400ms; keep
placeholder captions inside the frames in small uppercase sans, stone-grey
on a warm off-white panel if the frame is "empty", so the layout reads
correctly without real photography. Randomise the client hover photograph
offsets within the ranges in §8A row 12 each time the page loads, not on
every hover. Kill or simplify pinning under `prefers-reduced-motion` and
make sure content is reachable with scripting disabled (rows and clients
simply stack in normal flow).

## Verify

- Hero: headline is four centred uppercase serif lines; three frames sit at
  top-left, right and lower-left; entrance plays once with the §8A timings;
  scrolling parallaxes the right frame furthest.
- Underline links sweep in from the left over 1200ms with the specified
  cubic-bezier and sweep out to the right; reversed links behave inversely.
- Image placeholders are black, then fade out over 400ms after a 240ms
  delay once their image is ready.
- Vision and journal panels: white card centred over a parallaxing
  background, 0.16rem frame radius, no shadow.
- Services: seven rows pin and stack with visible slivers of earlier rows;
  numbers 01–07 in order; hairlines are warm off-white.
- Client index: frame starts clipped inset, expands to full-bleed while
  pinned, list translates inside; hovering a name dims the other thirteen
  to 16% and fades in three scattered photographs; leaving restores all.
- Contact block and journal card use only the fictional copy and `.example`
  links above; footer has exactly the items listed.
- At 390px wide: no horizontal scroll, service descriptions full width,
  cards fit, client names wrap, footer wraps.
- No cookie banner, menu, form, modal, video or extra section appears
  anywhere; palette contains only the §1 hex values.
