---
title: Kilometre Hundred
sourceUrl: https://www.r-100.no/
siteType: Art, Culture & Media
author: tole
tags: design-exhibition, horizontal-gallery, recycled-metal, manufacturing-route, designer-profiles
---

# Kilometre Hundred

## Role

You are a front-end developer building the website of Kilometre Hundred, a design exhibition about objects made entirely from reclaimed metal gathered, processed, and finished inside a radius of one hundred kilometres. The site has two views. The homepage is one full-screen gallery: a strip of large photographs that slides sideways as the visitor scrolls down, with four small columns of white text laid over the images at the top, a short headline, and an event line fixed at the bottom centre. There is no homepage footer. The second view is a designer page: a normal vertical page that opens with a tall photograph of a glowing lamp and the designer's name centred over it in large capitals, then walks through the product, the manufacturing route step by step with distances and coordinates, the extrusion process, and a single emissions figure, before closing with a footer that repeats the designer list and the event details. Choosing a designer name on the homepage leads to the designer view. There is no shop, checkout, account system, ticket booking, or contact form in the build, and no real photography is loaded: every photograph is a labelled placeholder box.

## Goal

The site should feel like a gallery wall in a dark room. The ground is dark grey-brown and black, the photographs are large and warm — glowing orange lamps, ribbed columns in sage green, mustard orange, and pale blue-grey, copper held in white gloves — and every word of text is small, bold, blocky, typewriter-like, and set in capitals in white. The argument of the exhibition is carried by numbers rather than prose: a hundred-kilometre radius, six manufacturing steps each with a distance from the origin point, a total distance travelled, and one emissions figure standing on its own. Motion is restrained and mechanical. The gallery slides sideways under vertical scrolling, photographs settle from a slight enlargement as they arrive, blocks of the page fade in quickly, a white underline grows under a hovered designer name, and on small screens a round orange menu button opens an overlay whose three white cards scale up in a stagger from the top-right corner. Nothing bounces, spins, parallaxes for decoration, or loops endlessly.

## Rules

- Use only the fictional exhibition name, company, designers, product, places, coordinates, distances, dates, and copy written in this prompt. Invent no further designers, objects, venues, sponsors, or contact details.
- Keep the palette to the single measured hex value in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is described in words only and set as a named colour word or mixed from black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- Designer names are always shown in their final settled spelling. No letter-scrambling effect is built, because its timing was never measured; the names simply read correctly from the first moment.
- The homepage gallery and the designer page are two views of one build. Choosing a designer name moves to the designer view; no timed jump-then-navigate sequence is built, because that delay was never measured.
- Every photograph is a labelled placeholder box. No real media is loaded, and no placeholder is given a photographic texture, gradient scene, or invented detail beyond its flat named-colour field and label.
- The only working controls are the designer names, which lead to the designer view, and, at small widths, the round menu button and the overlay it opens. Every other link label is inert text.
- Respect reduced-motion preferences: under reduced motion the gallery rests with its first panels visible and can be scrolled sideways by hand, photographs rest at their final size, fades and the underline change are skipped, and the menu overlay and its cards appear settled.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view. The small-screen menu overlay is the only overlay.

# Replica Specification

## §1 Palette and type

Measured colours, and only this one hex value:

- Mid grey #9ca3af: a measured palette reserve whose exact role was not verified; keep it out of the visible layout rather than guessing a role for it. It may be used only where a neutral mid grey is needed for a placeholder label or a hairline, and nowhere as a brand colour.

No other hex value was confidently measured, so every other colour is described in words only: dark grey-brown and black for the gallery and page backgrounds; glowing orange for the cylindrical lamps, the tall lamp photograph, the small-screen menu button, and the text on the menu cards; sage green for one ribbed column and the slatted lounge chair; mustard orange for one ribbed column and the orange table; pale blue-grey for one ribbed column; copper for the ribbed object held in white-gloved hands; silver-grey for metal parts and the extruded profile; and white for all text, for the menu cards, and for the gloves in the placeholder labels. The overall impression is a dark room lit by warm objects, with white capital letters floating over the photographs and one orange accent reserved for the lamp glow and the small-screen menu. Placeholder boxes use flat named-colour fields in the tones named in their labels, never new hex values.

Typography by character only, never by name. All text is small, bold, blocky, and typewriter-like, set in capitals with a slightly mechanical, stamped quality, including the large centred designer name on the designer page and the headline on the homepage. The small top columns, the event line, the manufacturing steps, and the footer all use the same voice at a small size; the designer name over the lamp photograph is the largest type on the site by far. Numbers — distances, coordinates, the emissions figure — sit in the same blocky capitals, with figures that align cleanly in the step list. Nothing is set in a serif face, nothing is italic, and no lowercase display type appears anywhere; the only mixed-case words are the placeholder labels and the press line in the footer.

## Homepage top text block

Across the top of the homepage, laid over the gallery photographs, sit four small columns of white capital text. The first column is the exhibition mark, reading exactly "K 100". The second column is the designer list, five names stacked in this exact order, each one a working link to the designer view:

- "MARA VELDT"
- "THEO ANSELM"
- "INES DUARTE"
- "RUVEN HALL"
- "PETRA VOSS"

The third column reads exactly "[ART DIRECTOR] / ELIAS RENARD", on two lines. The fourth column reads exactly "KILOMETRE HUNDRED EXHIBITION / NORTHALLOY'S HARBOUR SERIES / NORTHALLOY RECLAIM 100", stacked over three lines. The columns are small and quiet against the photographs, left-aligned, with generous dark space between them. Hovering or focusing a designer name grows a white underline beneath it over the timing in the motion table; the name itself does not change colour, weight, or spelling. The whole top block fades in on load over the short timing in the motion table and then stays fixed over the gallery while the photographs slide beneath it.

## Homepage gallery

The homepage is one full-screen strip of large photographs. Vertical scrolling drives the strip sideways in a smooth, continuous slide that follows the scroll, with no snapping to individual panels; the exact scroll-to-slide ratio was not recorded, so the slide simply tracks the scroll position evenly from the first panel to the last. Five panels are built, in this exact order, each one a full-height labelled placeholder box:

1. "Placeholder: glowing orange cylindrical lamps on dark grey"
2. "Placeholder: three tall ribbed columns in sage green, mustard orange, and pale blue-grey"
3. "Placeholder: hands in white gloves holding a copper ribbed object"
4. "Placeholder: a sage-green slatted lounge chair"
5. "Placeholder: an orange table"

Each placeholder fills its panel edge to edge with a flat named-colour field in the dominant tone of its label — dark grey behind the lamps, a muted split of the three column tones, dark grey-brown behind the gloves, sage green behind the chair, mustard orange behind the table — with its label set small in white capitals where it stays readable. As a panel arrives, its photograph settles from a slight enlargement, about a tenth larger than final size, down to its final size over the timing in the motion table; the panel does not fade, lift, or cast a shadow. Behind and between the panels the ground stays dark grey-brown to black. A faint canvas layer sits within the gallery composition and fades in on load over the timing in the motion table; what it draws was not verified, so in the build it is an empty dark layer that never covers text and never intercepts the pointer. The gallery has no arrows, dots, counter, caption bar, or visible scrollbar.

## Homepage headline and event line

Over the gallery, in the same small bold capitals, sits the headline, reading exactly: "FROM OFFCUT TO DESIGN OBJECT INSIDE A 100 KM RADIUS". It is one line of white text, no larger than it needs to be to hold its own against the photographs, and it carries no subheading, paragraph, or button. Fixed at the bottom centre of the homepage, over whichever panel is showing, sits the event line, reading exactly: "HARBOUR DESIGN WEEK PORT SABLE OLD CUSTOMS HOUSE 14 NOVEMBER 7-15". It stays in place while the gallery slides and never wraps into a second line at desktop width. The homepage has no footer, no social links, and no closing block; the event line is the last word on the view.

## Designer page hero

The designer view opens with a tall photograph of a glowing orange lamp, built as a full-width labelled placeholder box reading "Placeholder: tall glowing orange lamp photograph". Centred over it, in the largest type on the site, in bold blocky white capitals, is the designer's name, reading exactly "MARA VELDT". The name is shown settled and correct from the first moment; no scrambling, typing, or letter-by-letter reveal is built. The photograph settles from a slight enlargement to its final size as the view arrives, using the same image timing as the gallery panels, and the name block fades in with the page. No role line, biography, portrait, or date sits in the hero; the name and the lamp carry it alone.

## Designer page product

Below the hero, on the dark ground, the product block names the object in the same white capitals. It reads, in this exact order: "[EMBER LAMP]", then "MADE IN THE LOWLANDS", then "[EMBER LAMP] (58 cm)". The square brackets are part of the copy. There is no price, no buy button, no dimensions table, no materials list, and no paragraph of description; the three lines stand on their own with dark space around them, in the manner of a gallery label.

## Designer page manufacturing route

The route block opens with two heading lines in white capitals: "MANUFACTURING CLUSTER B [LW]" and "TRANSPORTATION ROUTE", followed by the total, reading exactly "TOTAL DISTANCE TRAVELLED: 487 KM". Beneath it, six manufacturing steps are listed in this exact order, each on its own line in the same small capitals, numbered, with the process, the place, the coordinates, and the distance from the origin point:

1. "1 Casting BRAMVELD 50.6120° N, 3.7410° E 84 km from the origin point"
2. "2 Extrusion VELDHAVEN 51.1040° N, 3.2080° E 91 km from the origin point"
3. "3 Machining LOONBURG 51.0520° N, 3.8640° E 47 km from the origin point"
4. "4 Extra parts GULPENDAAL 50.9180° N, 3.2610° E 88 km from the origin point"
5. "5 Sandblasting HEESTERVELD 51.7010° N, 5.4720° E 96 km from the origin point"
6. "6 Anodizing PORT SABLE 51.4470° N, 5.3920° E 81 km from the origin point"

The steps are plain text lines, not cards, not a table with borders, and not a map; no route line, pins, or diagram is built, because none was verified. The block fades in as it is reached, using the section fade timing in the motion table, and then rests still.

## Designer page process and emissions

After the route, the process block carries two heading lines in white capitals: "EXTRUSION PRESS" and "PROFILE", with a labelled placeholder for the metal profile reading "Placeholder: silver-grey extruded metal profile". No paragraph explains the press, and no diagram of the profile is drawn beyond the flat silver-grey placeholder field. The emissions block follows with a single figure standing alone in white capitals, reading exactly "48.72 kg CO2e". It has no label above it, no comparison, no chart, and no footnote in the build; the number is left to speak for itself, with dark space before and after it.

## Designer page footer

The designer view closes with a footer on the dark ground, in the same small white capitals. It repeats the designer list in the same order — "MARA VELDT", "THEO ANSELM", "INES DUARTE", "RUVEN HALL", "PETRA VOSS" — each name carrying the same growing white underline on hover or focus, and each leading back to the designer view. It repeats the event line exactly: "HARBOUR DESIGN WEEK PORT SABLE OLD CUSTOMS HOUSE 14 NOVEMBER 7-15". Below that sit the credit and link labels, in this exact order: "© 2025 Northalloy Materials", "formsbynorthalloy.example", "@formsbynorthalloy", "northalloy.example", and "Press inquiries". The link labels are inert text; they open nothing. There is no newsletter field, no address block, and no legal menu beyond these lines.

## Small-screen menu

At small widths the four top columns give way to the exhibition mark and a small round orange menu button at the top right, carrying the label "Menu". The button fades in on load after a short delay, over the timing in the motion table, and rests as a solid glowing-orange circle with white text. Choosing it opens a full-screen overlay over the page; the overlay itself opens over the timing in the motion table, and inside it three white rounded cards with orange capital text scale up from about a tenth of their final size, travelling in from the top-right corner where the button sits, one after another with the stagger in the motion table. The exact copy on the three cards was not recorded, so as a build decision the cards repeat copy already specified in this prompt: the first card carries the five designer names, each leading to the designer view; the second carries the exhibition line "KILOMETRE HUNDRED EXHIBITION / NORTHALLOY'S HARBOUR SERIES / NORTHALLOY RECLAIM 100"; the third carries the event line "HARBOUR DESIGN WEEK PORT SABLE OLD CUSTOMS HOUSE 14 NOVEMBER 7-15". Choosing the menu button again, or choosing a designer name, closes the overlay instantly; no closing timing was recorded, so no timed close is built. At desktop width there is no menu button and no overlay; the four columns are always visible.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the page, hovering links and controls at each scroll step, and choosing the non-anchor buttons. On desktop, 152 animations were recorded as started and 100 as cancelled; on mobile, 7 were recorded as started and 6 as cancelled. The desktop page measured 6522 px tall and the mobile page 4232 px tall, confirming a long scroll travel behind the full-screen gallery rather than a single fixed frame. No capture errors and no navigation timeouts occurred at either size. The headline findings against the earlier stylesheet-only table are fivefold. First, the designer-name hover underline is now measured live: width transitions of 300 ms with cubic-bezier(0.4, 0, 0.2, 1) fired 92 times on link underlines during the hover pass, alongside 11 colour and 5 background-color transitions of the same 300 ms timing; the much shorter width durations also recorded — around 2 ms and around 26 ms — are those same underline transitions interrupted mid-growth as the pointer left, not separate timings, and the 100 cancellations on desktop are mostly those interruptions. Second, the pooled 700 ms value is assigned: gallery photographs settle from a scale of about 1.10 to 1.00 over 700 ms with cubic-bezier(0.4, 0, 0.2, 1), recorded three times on desktop. Third, page blocks fade in with scripted animations that the stylesheet pass never saw: section blocks fade from transparent to opaque over 500 ms ease-in-out at both sizes, the fixed top text block fades over 200 ms ease-in-out on desktop, and two further blocks fade over 200 ms ease-out. Fourth, a canvas layer inside the gallery fades in over 200 ms, linear in its wrapper with ease-out shaping inside each keyframe segment, recorded three times on desktop; what the canvas draws was not verified. Fifth, the small-screen menu is real and now measured: the round orange menu button fades in over 300 ms linear after a 300 ms delay, choosing it opens an overlay over 399 ms, and three white cards scale from about 0.10 to full size while fading in, over 350 ms ease-out with delays of 0 ms, 150 ms, and 300 ms. Several stylesheet values never fired in either capture — the 300 ms image-scale keyframes, the 800 ms scale-in, the 399 ms overlay close, the endless 2000 ms rotation, the endless 900 ms spin, and the endless 2000 ms clip animation — so none of those is built as live motion. The letter-scramble of the designer name, the scroll-driven sideways slide, and the click jump-then-navigate produced no animation events and their timings remain not recorded.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Designer-name underline | Hover or focus | The underline beneath each designer name and footer link | White underline grows in width beneath the name; recorded 92 times during the hover pass, with interrupted growths of about 2 ms and about 26 ms when the pointer left early | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Width only; one iteration | Measured in rendered capture on desktop; built |
| Link colour change | Hover or focus | Designer names and footer links | Colour and background-colour shift alongside the underline; recorded 11 and 5 times respectively | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour only; one iteration | Measured in rendered capture on desktop; built as a subtle shift that keeps white text readable |
| Photograph settle | Panel or hero arrival | Gallery panel photographs and the designer hero photograph | Scale settles from about 1.10 to 1.00; sampled transform travelled from 1.1 to 1.00003 | 700 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform only; one iteration | Measured in rendered capture on desktop; built |
| Section fade | Load and scroll arrival | Page section blocks on both views | Opacity rises from 0 to 1; sampled opacity travelled the full range | 500 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Top text block fade | Load | The fixed four-column top text block | Opacity rises from 0 to 1 with a barely-there vertical settle | 200 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| Secondary block fade | Load | Two further page blocks | Opacity rises from 0 to 1 | 200 ms | 0 ms | ease-out | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| Canvas layer fade | Load | The canvas layer inside the gallery | Opacity rises from 0 to about 0.99; recorded three times | 200 ms | 0 ms | ease-out per keyframe segment inside a linear wrapper | Opacity only; one iteration | Measured in rendered capture on desktop; built as an empty dark layer |
| Menu button entrance | Load, small widths only | The round orange menu button | Opacity rises from 0 to 1 | 300 ms | 300 ms | linear | Opacity only; one iteration, held at final state | Measured in rendered capture on mobile; built |
| Menu overlay open | Choosing the menu button, small widths only | The full-screen menu overlay | Overlay opens over the page | 399 ms | 0 ms | ease per keyframe segment inside a linear wrapper | Opacity only; one iteration | Measured in rendered capture on mobile; built |
| Menu card entrance | Menu opening, small widths only | The three white rounded menu cards | Each card scales from about 0.10 to 1.00 while fading from about 0.1 to full opacity, travelling in from the top-right corner; the three cards stagger | 350 ms | 0 ms, 150 ms, and 300 ms | ease-out | Transform and opacity; one iteration | Measured in rendered capture on mobile; built |
| Scroll-driven sideways slide | Scroll | The horizontal gallery strip | Vertical scrolling drives the gallery sideways in a smooth, continuous slide that follows the scroll; no snapping was observed | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built as a scroll-tracking slide with no invented timing |
| Designer-name letter scramble | Load, and possibly hover | The large centred designer name | The name cycles through random capital letters, then settles letter by letter over several seconds | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, no animation events recorded; not built, name settled |
| Click jump-then-navigate | Choosing a designer name | The gallery and the designer view | The gallery jumps to that designer's panel and, after a short delay, the designer page opens | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, delay not recorded; built as a direct move to the designer view |
| First-load blank page | Load | The whole homepage | A blank white page for several seconds before content appeared on first load; reload was fast | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not reproduced in capture; not built, page settled and visible |
| Image-scale keyframes | Element entry | An image element | Image scale keyframe animation | 300 ms | Not recorded | linear | Scale only; one iteration | Measured stylesheet value, never recorded live; not built, the 700 ms settle is used instead |
| Scale-in keyframes | Element entry | An element | Scale-in keyframe animation | 800 ms | Not recorded | linear | Scale only; one iteration | Measured stylesheet value, never recorded live; not built |
| Menu overlay close | Menu closing | The menu overlay | Overlay closing animation | 399 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value, never recorded live; not built, overlay closes instantly |
| Rotation | Continuous | A rotating element | Endless continuous rotation | 2000 ms | Not recorded | linear | Rotation only; endless | Measured stylesheet value, no such element observed; not built |
| Spin | Continuous | A spinning element | Endless continuous spin | 900 ms | Not recorded | linear | Rotation only; endless | Measured stylesheet value, no such element observed; not built |
| Clip animation | Continuous | An element | Endless clip animation | 2000 ms | Not recorded | linear | Clip only; endless | Measured stylesheet value, no such motion observed; not built |

No other motion exists in the build: no parallax beyond the scroll-tracking gallery, no carousel autoplay, no marquee, no counter animation, no hover lift or shadow on the panels, and no endless loop of any kind. The kinetic character is a dark gallery sliding sideways under the scroll, photographs settling as they arrive, white underlines growing under names, and, on small screens, three white cards blooming out of an orange button.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the designer page was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the scroll travel measured 6522 px tall on desktop and 4232 px tall on mobile, so the sideways gallery is driven by a long vertical scroll at both sizes; the section fade of 500 ms ease-in-out runs at both sizes; at mobile width a round orange menu button labelled "Menu" sits at the top right, fades in over 300 ms linear after a 300 ms delay, and opens an overlay over 399 ms whose three white rounded cards with orange text scale in over 350 ms ease-out with delays of 0 ms, 150 ms, and 300 ms; and the desktop-only timings — the 300 ms underline and colour transitions, the 700 ms photograph settle, the 200 ms top-block and canvas fades — were not recorded on mobile, where hovering does not apply. Build decisions for narrow screens: keep the exhibition mark at the top left and the menu button at the top right, with the four top columns moved into the menu overlay cards as specified; keep the gallery panels full-height and full-width, sliding sideways under vertical scrolling exactly as on desktop; let the headline wrap to two lines rather than shrink below readability; keep the event line fixed at the bottom centre, allowed to wrap to two centred lines; on the designer view, stack the hero, product, route, process, emissions, and footer in one column with the same copy in the same order, letting each manufacturing step wrap beneath its number rather than truncating the coordinates; and keep every timing that was recorded at mobile width identical, with the underline change applying on focus and tap states. Nothing scrolls horizontally except the gallery strip itself.

## What does not exist

- No homepage footer, social links, or closing block; the event line fixed at the bottom centre is the last element on the homepage.
- No letter-scrambling, typing, or letter-by-letter reveal of any designer name; names are settled and correct from the first moment.
- No timed jump-then-navigate sequence when a designer name is chosen; the move to the designer view is direct.
- No blank first-load page; both views render settled and visible.
- No rotating, spinning, or clip-animated element, and no endless loop anywhere.
- No gallery arrows, dots, counter, caption bar, autoplay, snapping, or visible scrollbar.
- No map, route diagram, pins, or chart for the manufacturing route or the emissions figure; both are plain text.
- No price, buy button, dimensions table, materials list, biography, or product description paragraph.
- No working external links; the footer link labels are inert, and the only addresses are example addresses.
- No real photography; every image is a labelled placeholder box with a flat named-colour field.
- No shop, checkout, account, ticket booking, newsletter field, or comment system.
- No banner, chat widget, award badge, or consent prompt; the small-screen menu overlay is the only overlay.
- No serif or italic type anywhere in the visible design.

## Build

Build one self-contained page with two views and no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic blocky typewriter-like sans stack throughout, small bold capitals for nearly everything, and the largest size reserved for the designer name over the hero. Use the single measured hex value only as a neutral reserve, and describe dark grey-brown, black, glowing orange, sage green, mustard orange, pale blue-grey, copper, silver-grey, and white in words. Lay out the homepage in exact order: the full-screen gallery of five labelled placeholder panels — glowing orange cylindrical lamps on dark grey; three tall ribbed columns in sage green, mustard orange, and pale blue-grey; hands in white gloves holding a copper ribbed object; a sage-green slatted lounge chair; an orange table — sliding sideways as the visitor scrolls down, each photograph settling from a scale of about 1.10 to 1.00 over 700 ms with cubic-bezier(0.4, 0, 0.2, 1) as it arrives, with the empty dark canvas layer fading in over 200 ms; the four top text columns fixed over the gallery — "K 100", the five designer names "MARA VELDT", "THEO ANSELM", "INES DUARTE", "RUVEN HALL", "PETRA VOSS", "[ART DIRECTOR] / ELIAS RENARD", and "KILOMETRE HUNDRED EXHIBITION / NORTHALLOY'S HARBOUR SERIES / NORTHALLOY RECLAIM 100" — fading in over 200 ms ease-in-out, with a white underline growing under a hovered or focused name over 300 ms with cubic-bezier(0.4, 0, 0.2, 1); the headline "FROM OFFCUT TO DESIGN OBJECT INSIDE A 100 KM RADIUS" over the gallery; and the event line "HARBOUR DESIGN WEEK PORT SABLE OLD CUSTOMS HOUSE 14 NOVEMBER 7-15" fixed at the bottom centre, with no footer. Choosing a designer name moves directly to the designer view: the tall glowing orange lamp placeholder with "MARA VELDT" centred over it in the largest capitals, settled from the first moment; the product lines "[EMBER LAMP]", "MADE IN THE LOWLANDS", "[EMBER LAMP] (58 cm)"; the route block headed "MANUFACTURING CLUSTER B [LW]" and "TRANSPORTATION ROUTE" with "TOTAL DISTANCE TRAVELLED: 487 KM" and the six numbered steps with their places, coordinates, and distances exactly as specified; the process lines "EXTRUSION PRESS" and "PROFILE" with the silver-grey profile placeholder; the lone emissions figure "48.72 kg CO2e"; and the footer repeating the five designer names with the same underline, the event line, "© 2025 Northalloy Materials", "formsbynorthalloy.example", "@formsbynorthalloy", "northalloy.example", and "Press inquiries" as inert labels. Section blocks fade in over 500 ms ease-in-out as they are reached. At small widths, replace the four top columns with the mark and the round orange "Menu" button fading in over 300 ms linear after a 300 ms delay; choosing it opens the overlay over 399 ms with three white rounded cards scaling in over 350 ms ease-out at delays of 0 ms, 150 ms, and 300 ms, carrying the designer names, the exhibition line, and the event line, and choosing the button again or a name closes it instantly. Under reduced motion, rest the gallery with its first panels visible and hand-scrollable sideways, rest photographs at final size, skip the fades and underline growth, and show the menu overlay and cards settled.

## Verify

- The homepage fills the viewport at 1440 by 900 and at 390 by 844, with the gallery, top text, headline, and fixed event line all present and no footer.
- Scrolling down slides the five gallery panels sideways smoothly with no snapping, in the exact order specified, each a labelled placeholder box, and each photograph settles from about 1.10 to 1.00 scale over 700 ms as it arrives.
- The four top columns read "K 100", the five designer names in order, "[ART DIRECTOR] / ELIAS RENARD", and the three-line exhibition line, and hovering or focusing a name grows a white underline beneath it over 300 ms.
- The headline reads "FROM OFFCUT TO DESIGN OBJECT INSIDE A 100 KM RADIUS" and the fixed bottom-centre line reads "HARBOUR DESIGN WEEK PORT SABLE OLD CUSTOMS HOUSE 14 NOVEMBER 7-15" throughout the slide.
- Choosing a designer name moves directly to the designer view, where "MARA VELDT" sits settled and correctly spelled over the tall glowing orange lamp placeholder, with no scrambling at any point.
- The product lines, route headings, total distance, six numbered steps with coordinates and distances, process lines, profile placeholder, and the lone "48.72 kg CO2e" figure all read exactly as specified, in order.
- The designer footer repeats the five names with the growing underline, the event line, the credit, the two example addresses, the handle, and "Press inquiries", all inert.
- At 390 by 844 the round orange "Menu" button fades in after its delay, opens the overlay over 399 ms, and the three white cards scale in with the 0 ms, 150 ms, and 300 ms stagger; closing is instant.
- Section blocks fade in over 500 ms ease-in-out, the top block over 200 ms, and no rotation, spin, clip loop, banner, consent prompt, working external link, or real photograph appears anywhere.
- Under reduced motion the gallery rests hand-scrollable, photographs rest at final size, fades and underline growth are skipped, and the menu overlay appears settled.
