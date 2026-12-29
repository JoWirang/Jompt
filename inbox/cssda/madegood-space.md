---
title: Hearthline Homes — Extensions and Whole-House Renewals
sourceUrl: https://madegood.space
siteType: Agency & Studio
author: tole
tags: architecture, renovation, editorial, search, portfolio
---

# Hearthline Homes — Extensions and Whole-House Renewals

## Role

You are a front-end developer building a single-page editorial website for a fictional residential building studio. The page presents house extensions, loft conversions, basement dig-outs, whole-house refurbishments, kitchens, and bathrooms as a searchable photographic library rather than as a conventional sales brochure. Every project, district, person, count, duration, and sentence of copy in your build is invented for this replica; use the fictional names and wording supplied in this specification and do not substitute any real studio, city district, client, or project.

## Goal

Recreate the feeling of a quiet architectural journal that happens to be a working portfolio. A visitor should land on a full-bleed photograph of a renovated living room, read one calm serif headline, and immediately be invited to describe a room in plain language and search a library of photographs. Scrolling then rebuilds a house step by step through six numbered service chapters, each pairing an architectural drawing figure with a photograph, before a dark walk-through of featured projects, a district index, a recent-work list, and a closing sign-off with a second search field. The whole page is long, unhurried, and typographically led; motion is gentle, staggered, and mostly triggered by scroll position or hover.

## Rules

- Build one long scrolling page with a fixed slim header; do not add extra routes, dashboards, pricing tables, testimonials, or a contact form.
- Use fictional copy exactly in spirit: the studio is "Hearthline Homes", the city is the fictional "Alderport", and districts are invented names such as Bramblewick, East Fenner, Hollowmere, Kestrel Row, North Vale, Port Sable, Ternfield, and West Amble.
- Never reproduce a cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- All photography is represented by clearly labelled placeholder boxes describing the intended image; do not hotlink or invent image URLs.
- Search fields are presentational in the replica: typing may filter nothing, but the fields, suggestion chips, and searching indicator must exist and behave as specified in the motion table.
- Keep the palette to the seven measured colours in section 1; do not introduce extra hues for buttons, badges, or states.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, collapse durations to near-instant and remove staggered delays.
- Links that would leave the page point to fictional destinations such as https://hearthline.example/library or mailto:studio@hearthline.example; never link to a real domain.

# Replica Specification

## §1 Palette and type

The measured palette is a warm plaster-and-ink scheme. Page background is a pale warm plaster, #f6f2eb. Raised surfaces and inverse text use a near-white limewash, #fcfaf6. Sunken panels, placeholder fills, and quiet bands use a slightly deeper plaster, #ece6da. Primary text and the dark walk-through section use a blue-black ink, #252d31. Muted text, captions, and secondary labels use a slate grey, #566168. The single accent, reserved for focus rings, small markers, and the occasional link underline, is a muted brick red, #9a4a32. Large chapter numerals are set in a pale oak tan, #cdb08a, so the numbers read as furniture rather than as decoration competing with the photographs. No other colours are needed; photographic placeholders may use the plaster and ink tones above at reduced opacity, described in words rather than with additional hex values.

Typography pairs two characters. Display headlines, chapter titles, and pull statements use a warm optical serif with soft bracketed serifs, a moderate x-height, and old-style figures where available; it should feel like a book face, not a fashion face. Navigation, labels, captions, search fields, and body copy use a neutral humanist grotesque sans with open apertures. Labels are small, uppercase, and letterspaced. Display size is fluid, roughly from 38px on a narrow phone to 80px on a wide desktop, with tight leading near 1.05 and slightly negative tracking. Chapter numerals are much larger, fluid from about 64px to 128px, in the oak tan. Body text sits near 16px with generous leading around 1.55. Lead paragraphs step up fluidly to about 26px. Captions are 13px in the slate grey. Page margins are fluid, from 16px on mobile to 48px on desktop, and section spacing is fluid from about 64px to 144px.

## Header

A fixed slim header sits over the hero photograph and then over the plaster background as the visitor scrolls. On the left is the wordmark "Hearthline Homes" in the sans, small and confident, never a logo image. On the right are three text links: Library, About, Contact. A hairline rule under the header separates it from the page; the rule and the header text shift tone depending on whether the header is over a dark photograph or over pale plaster, transitioning colour over 500ms as recorded in the motion table. On load, the navigation items rise and fade in one after another with a long delay, so the header settles after the hero headline rather than competing with it. The header never grows, never gains a background panel, and contains no buttons, icons, or call-to-action pill. A skip-to-content link exists for keyboard users and appears only on focus.

## Hero and search

The hero fills the first viewport with a full-bleed photograph placeholder labelled "Placeholder photograph: sunlit renovated living room, marble fireplace, pale upholstered chairs, tall windows". A soft ink veil darkens the lower portion so text remains legible. Near the top, a small caption line reads "Bramblewick · Whole-house refurbishment · 38 weeks". The headline, in the serif at display size, reads "Extensions, lofts and whole-house renewals across Alderport." Beneath it, a label reads "Search photographs and projects", followed by a large underlined search field with the placeholder text "Describe what you are after". Under the field are three suggestion chips as plain text links: "open-plan kitchen", "loft with skylights", and "steel-framed doors". The hero photograph slowly settles from a slight enlargement to its natural size on load. A thin scroll cue line near the bottom repeatedly draws itself across and retracts, signalling that the page continues. The hero caption fades in late, after the headline. Nothing in the hero bounces, rotates, or loops except the scroll cue.

## Services — rebuilding the house

The second section is headed by a small label "Services", a serif title "What we take on", and a lead sentence: "From one bathroom to a whole house. Each service opens onto the photographs of that work." A cue line reads "Scroll to rebuild the house". Six numbered chapters follow in a fixed order, and scrolling through them feels like assembling a house from its shell to its rooms. Each chapter has the same anatomy: a figure label such as "Fig. 01 · Rear extension", a huge oak-tan numeral, a serif chapter title, a two-or-three-sentence summary, a facts line naming districts and a duration in weeks, a text link such as "See extensions" with a small count of photographs, and a framed photograph placeholder. The six fictional chapters are: 01 Extensions — "Rear, side-return and garden-room extensions that open a house up to its light and its garden." — East Fenner, Hollowmere, Kestrel Row, North Vale · 14–20 weeks · 29 photographs. 02 Lofts — "Roof spaces opened up into bedrooms, studies and sitting rooms, with the timber left on show where it earns its place." — Ternfield · 12 weeks · 8 photographs. 03 Basements — "Full-footprint dig-outs that add a family room, a guest bedroom and daylight to the floor nobody used." — Port Sable · 30 weeks · 7 photographs. 04 Whole-house refurbishments — "Whole houses stripped back and rebuilt inside, with new steelwork, new services and every finish in between." — Bramblewick · 38 weeks · 9 photographs. 05 Kitchens — "Kitchens planned around how you cook, with the cabinetry, worktops and lighting drawn as one." — Hollowmere, Kestrel Row · 14–18 weeks · 15 photographs. 06 Bathrooms — "Bathrooms and shower rooms with careful tiling, honest taps and a bath worth the soak." — West Amble · 9 weeks · 8 photographs. Alternate the photograph left and right on desktop; stack figure, numeral, title, summary, facts, link, and photograph on mobile. As each chapter enters the viewport its label, title, summary, and link rise and fade in sequence, the framed photograph unclips from a masked state while its image settles from a slight enlargement, and a thin progress line beside the chapter list fills to show position. A sticky miniature index lists "The existing house", the six numbered services, and "The finished house", highlighting the current chapter as the visitor scrolls.

## Statement band

After the sixth chapter, a quiet full-width band on the deeper plaster tone carries one serif sentence at title size: "Every drawing ends in a photograph. The library holds all of them." A supporting line reads "Describe a room in plain English and it finds the work." and a text link reads "Open the library". The band fades in gently as a whole; there is no button, card, or border box around it. This band is the hinge between the services and the featured work, so keep it spacious and still.

## Featured walk-through

A dark ink section follows, headed by a label "The work", a serif title "From stripped out to finished.", and a lead paragraph: "Eight projects in eight parts of Alderport. Extensions, kitchens, lofts, basements, bathrooms and whole houses, in fifty-three photographs." A link reads "See all of it in the library" and a cue reads "Scroll to walk through". Six project cards are presented as a scroll-driven walk: each card is a large framed photograph placeholder with a figure label, a project title, a facts line, and a "View project" link. The fictional projects are: Fig. 01 · Bramblewick — Whole-house refurbishment, Bramblewick · 38 weeks. Fig. 02 · East Fenner — Rear extension, East Fenner · 16 weeks. Fig. 03 · Hollowmere — Kitchen extension, Hollowmere · 14 weeks. Fig. 04 · Ternfield — Timber loft, Ternfield · 12 weeks. Fig. 05 · Port Sable — Basement dig-out, Port Sable · 30 weeks. Fig. 06 · West Amble — Bathroom renewal, West Amble · 9 weeks. A counter reads "01 / 06" and updates as cards pass. Below the walk, a caption strip lists all six figure captions in small muted text. Cards cross-fade and shift as they enter; hovering a card lifts its image slightly and deepens its shadow. Text in this section is limewash on ink, with captions in a softened tone described in words.

## District index

Back on plaster, a section headed "Where we work" presents eight districts as large serif names in a list, each with a photograph count: Bramblewick 9, East Fenner 7, Hollowmere 8, Kestrel Row 7, North Vale 7, Port Sable 7, Ternfield 8, West Amble 8. A small counter reads "01 / 08" and a caption above the list names the currently highlighted district with its work type and duration, for example "Bathrooms, West Amble · Bathroom · 9 weeks". Hovering or focusing a district name shifts it slightly, darkens it from slate to ink, and swaps the caption with a short fade. Each name is a link to the fictional library filtered by district. The list is typographic only; there are no map graphics, pins, or cards.

## Recent work list

A section headed "Recent work" with a count of 10 presents a numbered index of recent projects, each row showing a two-digit number, district, and work type: 01 Hollowmere · Extension, kitchen; 02 North Vale · Extension; 03 Hollowmere · Extension, kitchen; 04 Ternfield · Loft; 05 West Amble · Bathroom; 06 Kestrel Row · Extension, kitchen; 07 Port Sable · Basement; 08 Bramblewick · Whole-house refurbishment; 09 West Amble · Bathroom; 10 Kestrel Row · Extension, kitchen. Rows are separated by hairlines. Hovering a row fades and shifts its text and reveals a small thumbnail placeholder at the row edge on desktop. A closing link reads "The library — All 53 photographs". A counter reads "01 / 10". Clicking a row may open the viewer described next; if it does not, the row remains a plain link.

## Photo viewer

A full-screen viewer on the ink background can open over the page, showing one large photograph placeholder with a caption, a counter, and three text controls: Close, Previous, Next. Opening fades the viewer in while the photograph dissolves from the previous image; closing fades it out over a similar duration. Controls are plain text in limewash, never icon buttons in circles. The viewer traps focus while open, closes on Escape, and returns focus to the element that opened it. If the replica omits working viewer logic, the markup and styling for it should still exist and be reachable from at least one recent-work row.

## Sign-off footer

The footer opens with a serif line "Start with a room" and a second search field identical in style to the hero field, with the same label "Search photographs and projects", the same placeholder "Describe what you are after", and the same three suggestion chips. Below, navigation repeats Library, About, Contact, alongside "Photo credits" and "Back to the top". The studio name is set very large across the footer width in the serif, letterspaced so it spans the measure, in ink on plaster. A small line reads "© 2026 Hearthline Homes" and a credit line reads "Website by Studio Fenwick", a fictional credit. A small live clock or locality line may sit beside the copyright; if included, it updates once a minute and never animates. The footer has no social icons, no newsletter field, and no address block.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals; anything not observed is marked not recorded and no duration has been invented. All durations below are in milliseconds.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Hero photograph | Settles from scale 1.06 to natural size | 1850ms |
| Page load | Header navigation items | Rise and fade in, staggered by item | 1000ms each, delay 900ms plus 60ms per item |
| Page load | Hero caption | Fades in after headline | 700ms |
| Page load / idle | Scroll cue line | Draws across, holds, retracts from the far edge, looping | 2400ms, infinite |
| Scroll into view | Chapter figure label, title, summary | Rise and fade in sequence | 650ms in, 240ms out on chapter change |
| Scroll into view | Chapter photograph frame | Unclips from masked state while image settles from scale 1.12 | 1000ms frame, 1500ms image |
| Scroll into view | Thin rule / line elements | Scale across from zero to full width | 800ms |
| Scroll into view | Statement and story bands | Opacity cross-fade between states | 600ms in, 280ms out |
| Scroll position change | Header | Colour shifts between inverse and ink tones | 500ms |
| Hover / focus | Text links, chapter links, framed prints | Colour shift only, no movement | 150ms |
| Hover / focus | Wordmark and list rows | Opacity, filter, and transform settle | 280ms out, 800ms in |
| Hover / focus | District name | Caption text swaps with a fade | 480ms |
| Focus | Search field | Border colour and shadow deepen | 320ms |
| Scroll into view | Build step labels and lines | Fade, filter, and line scale | 320ms |
| Search submitted | Searching indicator line | Scales across repeatedly while waiting | 1100ms, infinite |
| Page transition | Page content | Fades and rises 20px on entry after a short gap | 540ms entry, 200ms gap, 240ms exit |
| Page transition | Header hairline | Fades out and back in | 240ms out, 540ms in |
| Viewer open / close | Photo viewer | Dissolves between photographs and fades out on close | 560ms dissolve, 480ms photograph entry |
| Reveal failsafe | Any reveal-gated element | Forced visible if reveal never fires | 1ms after a 3000ms delay |
| Reduced motion | All of the above | Durations collapse to near-instant, delays removed | 1ms |
| Carousel auto-advance timing | Featured walk-through | Not recorded | not recorded |
| Search result stagger | Library results grid | Not recorded on this page | not recorded |

Easing character, measured from the stylesheet: entrances use a long soft ease-out curve; exits use a shorter ease-in; the scroll cue uses an ease-in-out; a separate flight curve is reserved for elements travelling between positions. Do not substitute bounce, elastic, or spring easings anywhere.

## Responsive

At desktop widths around 1440px the page is a wide editorial measure with fluid margins up to 48px, two-column chapter layouts alternating photograph side, a sticky chapter index, and the featured walk presented as large cards with a visible counter. Breakpoints measured in the stylesheet cluster at 600px, 640px, 700px, 900px, and 1600px, with a portrait aspect-ratio adjustment for very tall narrow viewports. Below 900px chapters stack into one column, the sticky index collapses to a simple list or disappears, district names and recent-work rows remain full-width text rows, and the footer wordmark still spans the measure at a smaller size. At phone widths around 390px the hero headline wraps to several lines, the search field and chips stack, suggestion chips wrap, and photograph placeholders keep a portrait-friendly ratio. Hover-only effects must not hide content on touch devices: captions, counts, and links are visible without hover at every width. Honest limit: the desktop layout and motion were directly observed in a rendered capture at 1440 by 900; the phone layout at 390 by 844 is specified from the measured breakpoints and fluid sizing rather than from a completed rendered capture, so exact phone spacing, card heights, and counter placement are not recorded and should be judged against the breakpoint rules above rather than treated as pixel-exact.

## What does not exist

There is no pricing, no quote calculator, no testimonial carousel, no team grid, no blog, no map, no social icon row, no newsletter signup, no chat widget, and no cookie or consent banner. There are no pill buttons, gradient panels, drop-shadow cards, or rounded-corner containers; framing is done with hairlines, numerals, and whitespace. There is no autoplay video and no background music. Search does not need a working backend in the replica. Nothing on the page asks for an email address.

## Build

Build a single static page with semantic landmarks: header, main, one section per chapter group, and footer. Use CSS custom properties for the seven palette colours, fluid type sizes, fluid margins, and the duration scale (fast 150ms, base 320ms, slow 840ms) so motion stays consistent. Implement scroll reveals with an intersection observer that adds a visible class once per element, plus the 3000ms failsafe that forces reveal-gated content visible if observation never fires. Implement the scroll cue, searching indicator, page entry, and viewer dissolve as CSS keyframe animations with the durations in the motion table. Implement caption swaps, header tone change, and chapter highlighting in small vanilla script; a smooth-scroll library is optional and must be disabled under reduced-motion preferences. Photograph placeholders are figure elements with a plaster fill, a hairline frame, and a centred caption describing the intended photograph. Suggestion chips and district links point to https://hearthline.example/library with query strings; the contact link points to mailto:studio@hearthline.example. Keep all copy fictional as supplied.

## Verify

Check that the header contains only the wordmark and three text links; that the hero shows caption, headline, search label, field, three chips, and the looping cue; that six chapters appear in order with numerals, summaries, facts lines, counts, and alternating framed placeholders; that the statement band, dark featured walk with counter, district index with eight names and counts, recent-work list with ten rows, viewer markup, and sign-off footer with second search field and oversized studio name are all present. Confirm no more than the seven specified colours are used, that no real brand, district, or domain appears anywhere, that motion durations match the table and nothing bounces, that reduced-motion collapses animation, that keyboard focus is visible in the brick accent, and that at 390px wide nothing overlaps, chips wrap, and all captions remain readable without hover.
