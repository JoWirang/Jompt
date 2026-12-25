---
title: Wrencombe Renewal — Extensions, Lofts and Whole Houses
sourceUrl: https://madegood.space/
siteType: Real Estate & Architecture
author: agot
tags: architecture, renovation, scroll-story, photo-library, editorial
---

# Wrencombe Renewal — Extensions, Lofts and Whole Houses

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional residential renovation studio. The studio extends, converts and rebuilds period houses: rear and side extensions, loft conversions, basement dig-outs, whole-house refurbishments, kitchens and bathrooms. The page is organised as an architectural drawing that becomes a photograph. A visitor scrolls through six service chapters while a house drawing rebuilds itself, then walks through featured projects, browses districts, scans recent work and opens a photo viewer. Every photograph is a labelled placeholder box; no real photography, logo, person or place is reproduced.

Evidence note: motion rows labelled CDP were captured from the rendered page in a headless browser at 1920 by 1000 pixels with scrolling, hovering and button clicks, plus a 390 by 844 pixel mobile pass. Rows labelled CSS or JS were measured in the served stylesheet and script bundle but were not triggered during capture. No separate live visual inspection was available, so untriggered states are described from measured code values only, and rendered easing is reported where it differed from the declared easing.

## Goal

Build one self-contained page that feels like a set of measured drawings printed on plaster. The visitor should understand three things within one screen: what the studio builds, that every project is documented photographically, and that the whole archive can be searched in plain words. Scrolling is the primary interaction. A smooth-scroll layer with a low lerp factor gives the page a heavy, deliberate glide on fine-pointer devices, line-by-line text reveals rise and unblur as chapters enter, and a pinned house drawing gains one storey or wing per service chapter. The page ends with a search invitation, a clock, a back-to-top control and a footer wordmark spelled out letter by letter.

## Rules

- Fictional brand, districts, projects, durations and copy throughout. The studio is Wrencombe Renewal, working across the fictional city of Velmora and its districts North Velmer, Ostwick, Pellham, Rueford, Kestrel Hill, Dunmore, Ashcombe and Marlow Vale.
- No currency symbols or currency codes anywhere. No prices are shown at all; project scale is expressed in weeks and photograph counts.
- Media are labelled placeholder boxes with the figure number, subject and aspect ratio printed inside. Never hotlink or invent a photographic asset.
- Contact details use reserved example addresses only, for example hello@wrencombe.example in running text, never placed at the end of a sentence before a full stop.
- Corners are square everywhere. The single radius token is 0 pixels; pills, rounded cards and soft shadows do not exist on this page.
- Hairlines do the structural work: one-pixel rules in the border colour, and stronger one-pixel rules in the ink colour for section heads.
- Motion must honour reduced-motion preferences: durations collapse to 1 millisecond, page transitions lose their gap, and content is visible without any reveal.
- Keyboard access is mandatory: a skip link first, visible focus in the brick accent, arrow-key and escape handling in the photo viewer, and buttons for every chapter step.
- The search field accepts plain words and filters the fictional archive locally; it never submits to a server.

## Replica Specification

One page, six numbered sections in the markup, a fixed header, a preloader layer, a lightbox viewer and a footer. Desktop layout width caps at 1680 pixels (105rem) with page margins of clamp(16px, 6.4px plus 2.6vw, 48px) and a gutter of clamp(8px, 3.2px plus 1.3vw, 24px). Section padding is clamp(64px, 40px plus 6vw, 144px) vertically. Text measure caps at 608 pixels (38rem). The header is 64 pixels tall. Imagery ratios are fixed tokens: hero 16 by 9 on desktop and 4 by 5 on mobile, portrait 4 by 5, landscape 3 by 2, wide 16 by 9. Individual frames also carry per-item ratios such as 0.6667, 1.3333 and 1.5000, stored as inline custom properties and excluded from global timing resolution because they vary per element.

The narrative order is fixed: hero with search, services as a scroll-rebuild story with six chapters, a drawing-to-photograph band with a step index, featured projects as a horizontal-feeling walk, districts, recent work as a numbered list, then the sign-off search and footer. A chapter counter, a project counter reading 01 / 06 and a district counter reading 01 / 08 update as the visitor scrolls. The archive holds fifty-three photographs across eight projects; those counts appear in copy and in the library link.

## §1 Palette and type

Palette, measured from the served stylesheet custom properties:

- Limewash surface #FCFAF6, the lightest ground and inverse text.
- Plaster 50 #F6F2EB, the page background.
- Plaster 100 #ECE6DA, sunken panels and viewer surround.
- Plaster 200 #DED6C6, image placeholder fill.
- Plaster 300 #CFC6B5, hairline borders.
- Plaster 500 #8C8574, disabled text.
- Oak 300 #CDB08A, large numerals and lightbox link hover.
- Oak 700 #755530, quiet accent for captions and figure labels.
- Brick 600 #9A4A32, the accent: link hover, focus ring, active states.
- Steel 600 #566168, muted text.
- Steel 900 #252D31, primary ink, strong rules and the lightbox ground.
- Scrim is steel 900 at 55 percent alpha, written #252D318C. The hero veil is #252D3166 and the hero header wash is #252D3173. Translucent limewash variants #FCFAF6B3, #FCFAF633 and #FAF7F166 appear over photography placeholders and in the walk rail.

Type is a serif-led editorial pairing. Display and body headlines use a variable optical serif with Georgia as fallback; labels, navigation and captions use a variable grotesque sans with system sans fallback. Substitute free equivalents with the same optical sizes if the named families are unavailable, keeping the serif dominant: the stylesheet sets serif in thirty-three places against five sans declarations.

- Label 12 pixels (0.75rem), letter-spacing 0.08em, uppercase.
- Caption 13 pixels (0.8125rem). Small 14 pixels (0.875rem). Body 16 pixels (1rem), line-height 1.55, tracking minus 0.004em.
- Lead clamp(20px, 18.4px plus 0.5vw, 26px). Title small clamp(20px, 18.4px plus 0.4vw, 24px).
- Title clamp(28px, 23.2px plus 1.3vw, 44px), line-height 1.12, tracking minus 0.014em.
- Display clamp(38px, 24px plus 3.7vw, 80px), line-height 1.05, tracking minus 0.022em. The mobile pass rendered the hero headline at 38.43 pixels on a 390 pixel viewport with no horizontal overflow.
- Numeral clamp(64px, 44.8px plus 5vw, 128px) in oak 300 for chapter numbers.
- Oversized footer and walk titles use viewport clamps up to clamp(48px, 72px plus 4.5vw, 112px) and an 11.4vw footer wordmark.

Spacing scale in pixels: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Breakpoints measured in the stylesheet: 600, 640, 700, 900 and 1600 pixels, plus hover-capable and fine-pointer queries and an aspect-ratio query at 4 by 5. There are no support-query branches; nested rules and media queries carry the responsive behaviour.

## §2 Header and preloader

A fixed header, 64 pixels tall, transparent over the hero with inverse limewash text, then ink text once the hero passes. Left: the wordmark Wrencombe Renewal. Right: three navigation links, Library, About and Contact, each a 14 pixel sans label. A one-pixel header line sits under the bar. On load a preloader layer in plaster covers the viewport: the studio name rises, a rule draws across, then the layer lifts away. Header items enter after the preloader with a staggered rise. When the visitor scrolls down, the header recedes: wordmark and navigation items fade, blur and lift away over 280 milliseconds; scrolling up restores them over 800 to 1000 milliseconds. A story band under the header follows the same rhythm at 600 milliseconds in and 280 milliseconds out. Hovering a header link over the hero drops it to 75 percent opacity rather than changing colour; elsewhere links turn brick.

## §3 Hero and plain-words search

The hero is a full-width photograph placeholder at 16 by 9, veiled with the steel wash, carrying a caption in the corner: a district, a project type and a duration, for example Pellham, whole-house refurbishment, thirty-eight weeks. The headline sits low-left in display serif: Extensions, lofts and whole-house refurbishments across Velmora. Under it, a search field labelled Search photographs and projects with three example queries as text links: open-plan kitchen, loft with skylights, steel-framed doors. Choosing an example fills the field and filters the archive grid below the fold; typing filters live. A small cue line with an animated rule invites scrolling. The hero photograph settles from scale 1.06 to 1 over 1850 milliseconds on load while the headline lines rise with stagger. On mobile the hero ratio becomes 4 by 5 and the headline renders near 38 pixels.

## §4 Services: scroll to rebuild the house

Section head: a label reading Services, the title What we take on, and a lead line: From one bathroom to a whole house. Each service opens onto the photographs of that work. A cue reads Scroll to rebuild the house. Six chapters follow, each with a figure label, an oak numeral, a serif title, a two-line summary, a district and duration line, and a link into the filtered library with a photograph count:

1. Extensions. Rear, side-return and garden-room extensions that open a house up to its light and its garden. North Velmer, Ostwick, Rueford and Kestrel Hill, fourteen to twenty weeks. See extensions, 29 photographs.
2. Lofts. Roof spaces opened up into bedrooms, studies and sitting rooms, with the timber left on show where it earns its place. Marlow Vale, twelve weeks. See lofts, 8 photographs.
3. Basements. Full-footprint dig-outs that add a family room, a guest bedroom and daylight to the floor nobody used. Dunmore, thirty weeks. See basements, 7 photographs.
4. Full refurbishments. Whole houses stripped back and rebuilt inside, with new steelwork, new services and every finish in between. Pellham, thirty-eight weeks. See full refurbishments, 9 photographs.
5. Kitchens. Kitchens planned around how you cook, with the cabinetry, worktops and lighting drawn as one. Ostwick and Rueford, fourteen to eighteen weeks. See kitchens, 15 photographs.
6. Bathrooms. Bathrooms and shower rooms with careful tiling, good taps and a bath worth the soak. Ashcombe, nine weeks. See bathrooms, 8 photographs.

A pinned drawing panel beside the chapters shows the existing house as a rear axonometric placeholder. As each chapter crosses the viewport centre, the drawing gains that chapter's element and the previous chapter's text exits upward with blur. Chapter entrances are choreographed: figure label, numeral, title, summary, meta line and link rise in sequence, then the chapter photograph frame unclips while its inner image settles from scale 1.12. A step index lists The existing house, the six numbered services and The finished house as buttons; the active step line thickens to scaleY 3 and its label unblurs, and clicking a step smooth-scrolls to that chapter.

## §5 Every drawing ends in a photograph

A full-width band closes the story: the finished-house drawing, the title Every drawing ends in a photograph, and copy explaining that the library holds all fifty-three photographs and can be searched by describing a room in plain words. A single link, Open the library, carries an arrow that translates 0.25em on hover while the link ground fills with ink and its text turns limewash over 320 milliseconds. This band is the conversion point of the page; keep it quiet, one link, no form.

## §6 Featured projects walk

Section head: a label reading The work, copy stating eight projects in eight parts of Velmora across fifty-three photographs, the title From stripped out to finished, and a cue, Scroll to walk through. Six project cards advance as the visitor scrolls, each a large placeholder frame with figure number, district, project title, type and weeks, and a View project link. Fictional entries: whole-house refurbishment in Pellham at thirty-eight weeks, rear extension in North Velmer at sixteen weeks, kitchen extension in Ostwick at fourteen weeks, timber loft in Marlow Vale at twelve weeks, basement dig-out in Dunmore at thirty weeks, and a sixth card repeating the Pellham house as the walk loops. A counter reads 01 / 06 and updates per card; a rail of small buttons jumps between cards, the active rail mark filling with a half-strength current-colour wash on hover. Card images scale to 1.02 on hover over 840 milliseconds. The walk canvas crossfades at 400 milliseconds linear when the active card changes.

## §7 Districts: where we work

Title Where we work, counter 01 / 08. Eight district rows, each a large serif name with a photograph count: Ashcombe 8, Rueford 7, North Velmer 7, Ostwick 8, Kestrel Hill 7, Dunmore 7, Marlow Vale 8, Pellham 9. Rows fade to full opacity as they enter, measured at 320 milliseconds linear, and hovering a row previews a captioned placeholder, for example Bathrooms, Ashcombe, bathroom, nine weeks. Each row links to the library filtered by that district. Keep the list typographic; no map is drawn.

## §8 Recent work and the photo viewer

Title Recent work with a count of ten, and a link to open the library. Ten numbered rows list district, type and a thumbnail placeholder: Ostwick extension and kitchen, Kestrel Hill extension, Ostwick extension and kitchen, Marlow Vale loft, Ashcombe bathroom, Rueford extension and kitchen, Dunmore basement, Pellham full refurbishment, Ashcombe bathroom, Rueford extension and kitchen. A closing link reads The library, all fifty-three photographs, with an arrow. Clicking any photograph opens the lightbox: steel 900 ground, the frame centred, caption and facts under it, Close, Previous and Next buttons, and a counter reading 01 / 10. The viewer crossfades photographs at 320 milliseconds, swaps caption text with a 480 millisecond fade, and supports arrow keys and escape. Rows reveal with stagger as the list enters; caption colour shifts from muted to ink on hover over 150 milliseconds.

## §9 Sign-off and footer

The sign-off repeats the invitation: a label Start with a room, the city name Velmora in display serif, the same search field and the same three example queries, then Library, About, Contact and Photo credits links. A live clock shows local time as a small label. A Back to the top button with an underlined label returns to the hero using the smooth-scroll layer. The footer spells the wordmark across the full width at 11.4vw with spaces between letters, then a small line with the year, the studio name and a credit line for the fictional design partner. No social icons, no newsletter field, no address block.

## §8A Motion Table

Timing tokens measured in the stylesheet: fast 150 milliseconds, base 320 milliseconds, slow 840 milliseconds. Easings: ease-out cubic-bezier(0.19, 1, 0.22, 1), ease-in-out cubic-bezier(0.645, 0, 0, 1), flight cubic-bezier(0.65, 0, 0.35, 1), ease-in cubic-bezier(0.5, 0, 0.8, 0.4), and a reveal curve cubic-bezier(0.215, 0.61, 0.355, 1) used by script-driven reveals. Under reduced motion every token collapses to 1 millisecond. Capture recorded 273 animation events; 41 reveal-failsafe fallbacks and 6 preloader events are excluded from the genuine count of 226, leaving chapter reveals, header transitions, image settles and hover transitions as genuine rendered motion. Library: a Lenis-style smooth scroller plus the Web Animations API; free alternative is native scroll with CSS scroll-behaviour smooth and IntersectionObserver reveals, accepting a less weighted glide. Reduced-motion fallback for every row: final state applied instantly, no blur, no translation.

| Source | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour |
|---|---|---|---|---|---|---|
| CDP | Page load | Preloader layer, transform | covering viewport to lifted away | 1150ms, delay 0 | cubic-bezier(0.76, 0, 0.24, 1) rendered | Blocks scroll until lifted |
| CDP | Page load | Preloader name, transform | translateY 100 percent to 0 | 1200ms | cubic-bezier(0.19, 1, 0.22, 1) | None |
| CDP | Page load | Preloader rule, transform scaleX | 0 to 1, then collapses | 720ms in, 520ms collapse | ease-out token, then cubic-bezier(0.645, 0, 0, 1) | None |
| CDP | After preloader | Header navigation items, opacity, filter, transform | opacity 0, blur, translateY 12px to settled | 1000ms, delay 900ms plus 60ms per item | cubic-bezier(0.215, 0.61, 0.355, 1) | None |
| CDP | Page load | Hero photograph, transform scale | 1.06 to 1 | 1850ms | cubic-bezier(0.19, 1, 0.22, 1) | None |
| CDP | Chapter enters | Chapter text lines, opacity, filter, transform | opacity 0, blur 0.3rem, translateY 1.25rem to settled | 800ms, delays stepping 55ms from about 160ms | cubic-bezier(0.215, 0.61, 0.355, 1) | IntersectionObserver threshold, once per chapter |
| CDP | Chapter enters | Chapter figure label, title, summary, link | rise and unblur | 650ms, delays 160ms to 840ms in 50 to 55ms steps | cubic-bezier(0.215, 0.61, 0.355, 1) | Scroll-triggered |
| CDP | Chapter exits | Chapter figure, numeral, title, summary, meta, link | opacity 1 to 0, translateY 0 to minus 14px, blur in | 240ms, stagger 15ms per element | cubic-bezier(0.5, 0, 0.8, 0.4) | Scroll-triggered on chapter change |
| CDP | Chapter enters | Chapter photograph frame, clip-path and rise | clipped and lowered to full frame | 1000ms, delay 360ms | cubic-bezier(0.19, 1, 0.22, 1) | Scroll-triggered |
| CDP | Chapter enters | Chapter photograph image, transform scale | 1.12 to 1 | 1500ms, delay 360ms | cubic-bezier(0.19, 1, 0.22, 1) | Scroll-triggered |
| CDP | Scroll down | Header wordmark and items, opacity, filter, transform | settled to opacity 0, blur, lifted | 280ms | cubic-bezier(0.5, 0, 0.8, 0.4) | Direction-aware, hides on descent |
| CDP | Scroll up | Header wordmark and items | hidden to settled | opacity and filter 800ms, transform 1000ms, delays 0, 60, 120, 180ms | cubic-bezier(0.215, 0.61, 0.355, 1) and ease-out token | Direction-aware, returns on ascent |
| CDP | Scroll direction | Story band and header line, opacity | 1 to 0 and back | 600ms in, 280ms out | ease-out token in, ease-in token out | Follows header state |
| CDP | Hover or active step | Build step line, transform scaleY; step label opacity and filter | scaleY 1 to 3, label muted to full | 320ms | cubic-bezier(0.19, 1, 0.22, 1) | Step index pinned beside chapters |
| CDP | Image loaded | Frame image, opacity | 0 to 1 | 840ms | cubic-bezier(0.19, 1, 0.22, 1) | Lazy images fade in on load |
| CDP | Hover | Link colour | ink to brick #9A4A32 | 150ms | cubic-bezier(0.19, 1, 0.22, 1) | None |
| CDP | Idle cue | Chapter cue rule, transform scaleX | 0 to 1 from left, hold, exit to right | 2400ms infinite, keyframes at 45, 55 and 56 percent | Declared ease-in-out token, rendered linear in capture | Loops while cue visible |
| CSS | Hover | Card, service and story frame images, transform scale | 1 to 1.02 | 840ms | cubic-bezier(0.19, 1, 0.22, 1) | None |
| CSS | District row enters | Row opacity | dim to full | 320ms | linear | Scroll-triggered |
| CSS | Walk card change | Walk canvas and rooms layer, opacity | crossfade | 400ms | linear | Scroll-driven card advance |
| CSS | Search running | Results top rule, transform scaleX | 0 to 1 | 1100ms infinite | cubic-bezier(0.19, 1, 0.22, 1) | While filtering |
| CSS | Route change | Page out and page in, opacity and translateY | out to opacity 0, translateY minus 8px; in from opacity 0, translateY 20px | out 240ms, in 540ms, gap 200ms, photo 480ms, viewer dissolve 560ms | ease-in token out, ease-out token in | View-transition navigation |
| JS | Reveal, desktop | Text lines, focus blocks, drawn rules, hairlines | rise, unblur, clip and scaleX reveals | text 750ms stagger 60ms, focus 700ms, draw 900ms, rule 1000ms, gaps 220, 90 and 200ms, extra line 60ms | cubic-bezier(0.215, 0.61, 0.355, 1) | IntersectionObserver sequences |
| JS | Reveal, mobile | Same reveal set, tighter timing | same from and to states | text 650ms stagger 45ms, focus 550ms, draw 700ms, rule 700ms, gaps 110, 50 and 100ms | cubic-bezier(0.215, 0.61, 0.355, 1) | IntersectionObserver sequences |
| JS | Caption swap | Viewer and walk caption text, opacity | 0 to 1 | 480ms | cubic-bezier(0.19, 1, 0.22, 1) | On card or photo change |
| JS | Smooth scroll | Whole page scroll position | native delta to eased glide | lerp 0.065, fine pointer only, nested scroll allowed | Exponential lerp, no fixed duration | Disabled for touch and reduced motion |
| CSS | Reveal failure fallback | Any unrevealed block, visibility, opacity, clip-path, transform | hidden to visible | 1ms after 3000ms delay, forwards | linear rendered | Safety net only, excluded from genuine motion |

Absent-selector note: stylesheet rules for search results, filter chips, contact form fields, choice inputs, progress bars and gallery navigation exist in the served CSS but have no matching elements on the homepage; they belong to the library and contact routes and are described here only as timing tokens, not as homepage sections. The homepage itself carries two search forms, twenty-nine images and no video element or video file reference of any kind.

## Responsive

At 900 pixels and above the chapter layout is two columns with the pinned drawing; below 900 the drawing stacks above the chapter text and the step index becomes a horizontal strip. At 700, 640 and 600 pixel breakpoints the district rows, recent list and footer wordmark compress, margins reach their 16 pixel floor and the hero ratio switches to 4 by 5. The mobile capture at 390 by 844 rendered the headline at 38.43 pixels, page height about 22364 pixels, with no horizontal overflow. Touch devices skip the smooth-scroll layer entirely and use the tighter mobile reveal timings. Hover states are gated behind hover-capable media queries so touch taps never stick in a hover colour.

## What does not exist

No prices, estimates or budget calculator. No testimonials, client logos, team portraits, awards strip or press mentions. No map, no address block, no opening hours. No newsletter signup, no social feed, no video hero and no background video anywhere. No cookie banner in the captured page, no chat widget, no pop-up. No rounded corners, drop shadows or gradient washes beyond the flat hero veil. The library, about and contact destinations are separate routes; this page only links to them and filters its own archive in place.

## Build

Semantic landmarks: header, nav, main with six sections, footer, and a dialog element for the viewer. Custom properties carry the palette, type, spacing, easing and duration tokens exactly as measured; per-item ratios stay inline. Reveal choreography uses the Web Animations API with fill backwards so text is never trapped invisible, plus the 3000 millisecond failsafe. The smooth scroller is a small lerp loop on requestAnimationFrame, gated to fine pointers and disabled under reduced motion; anchor jumps route through it with an easing function, falling back to native scrolling. Search filtering is a local array of fifty-three fictional photograph records with title, district, type, weeks and tags; example queries are buttons that set the field value. Counters update from IntersectionObserver entries. All placeholder frames are figure elements with a printed label and ratio, background plaster 200, one-pixel border.

## Verify

Check the header hides on descent at 280 milliseconds and returns on ascent at 800 to 1000 milliseconds. Scroll the services story and confirm each chapter exits at 240 milliseconds with 15 millisecond stagger while the next enters at 650 to 800 milliseconds. Confirm the hero image settles over 1850 milliseconds and the preloader lifts at 1150 milliseconds. Hover a card and measure the image reaching scale 1.02 over 840 milliseconds. Open the viewer, step through ten photographs, and confirm caption fades at 480 milliseconds with working arrow keys and escape. Resize to 390 by 844: headline near 38 pixels, no horizontal overflow, hero ratio 4 by 5. Enable reduced motion: every duration collapses to 1 millisecond and all copy is visible without scrolling. Search for steel-framed doors and confirm the archive filters locally with the 1100 millisecond searching rule. Confirm no currency symbol, no real place name and no rounded corner appears anywhere on the page.
