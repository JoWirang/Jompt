---
title: Maison Carmin
sourceUrl: https://bureaurouge.com/
siteType: Agency & Studio
author: tole
tags: creative-studio, project-index, red-announcement, monospace-type, image-production
---

# Maison Carmin

## Role

You are a front-end developer building the website of Maison Carmin, a creative studio dedicated to image and production. The site has two views in a single page: a homepage and an About view reached from the navigation. The homepage is a full-screen hero photograph with a short intro paragraph overlapping its lower right, followed by a tall project index of twelve rows with one centred preview image, a minimal footer carrying a copyright line, three language codes, and a live city clock, and a bright red announcement bar fixed at the bottom left. The About view carries an approach statement, a fields list, a "DISCOVER MORE" line, an expertise list, and a short story paragraph. There is no shop, checkout, account system, contact form, search, or booking flow in the build, and no video actually plays.

## Goal

The site should feel calm, precise, and almost empty: a white ground, small narrow typewriter-like lettering everywhere, pale grey index rows that darken under the pointer, and one loud note of bright red — the wooden table edge in the hero photograph and the announcement bar fixed over the lower left corner. The hero image does the visual work; everything else is quiet text with generous air around it. Motion is restrained and functional: short colour and border transitions around the header, a footer filter change, the announcement bar sliding up once shortly after load, a slide-in menu panel with a fading overlay at small widths, and a footer clock that ticks every second. Nothing bounces, parallaxes, marquees, or scales on scroll, and the hero rests still in its final visible state.

## Rules

- Use only the fictional studio name, people, clients, projects, places, dates, and copy written in this prompt. Invent no further projects, clients, team members, or contact details.
- Keep the palette to the single measured hex value in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; white, black, pale grey, bright red, and dark charcoal are described in words only and set as named colour words or mixed from black at partial opacity, never as new hex values.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The navigation words "PROJECTS,", "TALENTS,", and "CONTACT" are static, inert labels; their destinations were not recorded, so they lead nowhere. Only "ABOUT," does anything: it switches to the About view, and the studio wordmark returns to the homepage view.
- The twelve project rows are the whole index. A longer list of twenty rows was seen, but the remaining eight rows and their order were not recorded, so they are not built and no order is claimed for them.
- Every photograph is a labelled placeholder box. No real media is loaded, and the hero is a still placeholder, never a video.
- The red bar at the bottom left is an announcement about the studio's former name, not a consent prompt. It slides up once after load and its close mark dismisses it; no other banner, chat widget, award badge, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: under reduced motion the announcement bar and the small-width menu panel rest settled in place, the header and footer transitions are skipped, and the clock still reads correctly.
- The language codes in the footer are inert text. No language switching is built, because none was recorded.

# Replica Specification

## §1 Palette and type

Measured colours, and only this one hex value:

- Dark red #a00909: a measured palette value whose exact role was not verified; it sits close to the red of the announcement bar and the red wooden table in the hero photograph. Use it for the announcement bar fill, and nowhere else.

Colour beyond this value is described in words only: white for the page ground; black for primary text and for a hovered project row; pale grey for the resting project index rows and other quiet text; bright red for the wooden table edge inside the hero placeholder; and dark charcoal, near black, for the hero photograph's shadows and background. The overall impression is a white page with small black and pale grey type, one dark photographic field at the top, and one red bar pinned to the lower left. Placeholder boxes use flat named-colour fields in muted tones with a short label, never new hex values.

Typography by character only, never by name. Everything is small, narrow, typewriter-like monospace lettering: the header wordmark, the navigation, the hero intro, the project index rows, the footer, the announcement bar, and the About view text. Uppercase is used for the wordmark, navigation, section labels, and the expertise list; the intro and approach paragraphs are sentence case. A few single words inside the About text break the pattern in an italic, serif-like style — "photography", "precise", "crafted", "architecture", and the former studio name — and those words alone are set that way. Nothing is set in a decorative display face, and no headline is large; the restraint of the type is the identity.

## Header

Both views share one header. At the left sits the wordmark "MAISON CARMIN" in small uppercase monospace lettering; choosing it returns to the homepage view. The navigation reads, in this exact order and with its trailing commas kept: "PROJECTS,", "TALENTS,", "ABOUT,", "CONTACT". Hovering a navigation word gains an underline; the underline was observed to be fast, under half a second, but its exact timing was not recorded in either rendered capture, so in the build the underline applies instantly with no timed transition. Only "ABOUT," acts, switching to the About view; the other three words are inert. The header itself is a quiet band over the page: its text colour transitions once shortly after load and again when the page state changes, and its background border colour transitions on the same state changes, both on the short timings given in the motion table. At small widths the inline navigation gives way to a single "Menu" button that opens the slide-in menu described under Responsive; that button and panel were recorded at the mobile size only.

## Hero

The homepage opens with a full-screen hero photograph: a close-up of a bright red wooden table edge against a dark charcoal, near-black background. Build it as a labelled placeholder box filling the first viewport, reading for example "Placeholder: full-screen photograph, close-up of a bright red wooden table edge against a dark background". Overlapping the lower right of the photograph sits the intro block in small monospace lettering, four lines in this exact order:

- "MAISON CARMIN"
- "CREATIVE STUDIO"
- "Image & Production"
- "A creative studio dedicated to image and production, shaping meaningful visual narratives through a calm, precise and collaborative approach."

On load in the original, a plain white screen with small centred text showed for several seconds, then the hero photograph faded and scaled in over a few seconds. Neither the white screen nor the fade was recorded as a timed animation in the rendered captures, and the meaning of the centred text was not verified, so the build shows no loading screen at all: the hero placeholder and intro rest settled in their final visible state from the first paint. Whether the hero is a still photograph or a very slow video could not be verified — it looked still, and no running animation was recorded on it at either captured size — so it is built as a still placeholder with no movement of any kind.

## Project index

Below the hero runs the project index: one tall row per project, the project title at the left, the client name centred, and the year at the right, all in small monospace lettering resting in pale grey. A single centred preview image accompanies the index and changes per row; build it as one labelled placeholder box centred over or between the rows, reading for example "Placeholder: centred project preview photograph", showing the first project's preview at rest. Hovering a row turns that row's title, client, and year from pale grey to black and swaps the centred preview to that row's image. The swap was observed to be fast, under half a second with a quick fade, and a measured stylesheet value of 250 ms exists for the preview media filter, but no hover transition was recorded firing in either rendered capture despite extensive hovering, so in the build the colour change and preview swap apply instantly with no timed transition. Rows are not links; choosing a row does nothing, because no project page was recorded.

Twelve rows are built, in this exact order, title then client then year:

1. "Harbour Lights Dinner" — "Harbour Lights" — "2026"
2. "The Last Day of August" — "Velmara" — "2025"
3. "Stride" — "Stride" — "2025"
4. "Studio Visit - Maribel" — "Maribel" — "2025"
5. "Orla" — "Orla" — "2025"
6. "A Softer Light" — "Orla" — "2024"
7. "Julien Marceau" — "Julien Marceau" — "2024"
8. "A Conversation with Tomas" — "Tomas" — "2023"
9. "A Day with Camille" — "Camille" — "2023"
10. "A Quiet Coast" — "A Quiet Coast" — "2023"
11. "Workshop" — "Workshop" — "2023"
12. "Velmara - ..." — "Velmara" — "2023"

The trailing ellipsis in the twelfth title is part of the copy and is kept exactly. The full list as shown ran to twenty rows; the remaining eight rows were not captured and their order was not verified, so the index ends at the twelfth row with no continuation cards, no "load more" control, and no invented titles.

## Footer

A minimal footer closes the homepage in the same small monospace lettering. It carries three items: the copyright line "© 2026 Maison Carmin", the language codes "EN / FR / NL" as inert text, and a live clock reading in the form "08:14:32 VALBRUNE" — hours, minutes, and seconds followed by the city name in uppercase. The clock ticks every second, updating its seconds in place; it is the only continuously changing element on the page. The footer as a whole carries a short filter transition on state change, timed in the motion table, though its opacity and position were sampled constant throughout both captures, so nothing visibly fades or moves. No address, email, social links, or legal links appear in the footer, because none was recorded.

## Announcement bar

Fixed at the bottom left of the homepage, over the page content, sits a bright red announcement bar filled with the measured dark red. Its text reads exactly: "Elena Voss Prod becomes Maison Carmin [X]". The "[X]" at the end is the close mark; choosing it dismisses the bar. The bar is not present at first paint: it slides up into place once, shortly after load, on the entrance timing given in the motion table — a short upward transform beginning after a delay of about two and a half seconds — and rests there until dismissed. Dismissing it slides it back down on the same short duration. This bar is an announcement about the studio's former name; it is the only overlay on the homepage besides the small-width menu, and no consent prompt of any kind accompanies it.

## About view

Choosing "ABOUT," switches to the About view under the same header. It is a quiet text page in the same small monospace lettering, sections in this exact order. First, the label "[OUR APPROACH]" above this paragraph, kept exactly: "We develop and produce photography and film for brands and cultural projects. From early direction to final delivery, we keep the process controlled - clear intent, precise decisions, and a focus on what is essential. Our approach is calm and crafted. We avoid effects for the sake of style, and build images through composition, light, rhythm and detail, so the work feels assumed rather than demonstrated." Inside that paragraph the words "photography", "precise", and "crafted" are set in the italic serif-like style. Next, the label "[FIELDS WE'RE DRAWN TO]" above the single line "Fashion, architecture, design, scenography, craft & culture.", with "architecture" in the italic serif-like style. Next, the line "DISCOVER MORE" standing alone; it is inert text, because no destination for it was recorded. Next, the label "[OUR EXPERTISE]" above a five-item uppercase list, in this exact order: "CREATIVE CONCEPTION", "PHOTOGRAPHY", "VIDEOGRAPHY", "PRODUCTION", "ART DIRECTION". Finally, the story paragraph, of which only the beginning and end were captured; build exactly this, with the ellipsis kept and nothing invented between: "Our story began in 2013, when Elena Voss first started exploring photography… In 2026, Elena Voss Prod. evolved into Maison Carmin." The former studio name at the end is set in the italic serif-like style. No portrait, team grid, client logo wall, or contact block appears on the About view, because none was recorded.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full page, hovering at each scroll step, and choosing the non-anchor buttons. On desktop, 10 animations were recorded as started and 1 as cancelled; on mobile, 12 were recorded as started and 1 as cancelled. The page measured 2392 px tall on desktop and 5445 px tall on mobile. No script-driven animations were running at load, after scrolling, or at the end of either capture, and no keyframed animation of any kind was recorded — every recorded animation is a one-iteration style transition. The headline findings against the earlier stylesheet-only table are fivefold. First, the 250 ms colour transition with a 125 ms delay belongs to the header wrapper, not to the hero or intro text, and its rendered easing is cubic-bezier(0.37, 0, 0.63, 1); it fired at both sizes. Second, the announcement bar's entrance is now measured live: a 275 ms upward transform after a 2500 ms delay with cubic-bezier(0.5, 1, 0.89, 1), and on desktop its dismissal was also recorded at 275 ms with cubic-bezier(0.45, 0, 0.55, 1). Third, the pooled 300 ms opacity and 450 ms transform stylesheet values are assigned at the mobile size: they are the slide-in menu overlay fading in and the menu panel sliding in from the right, neither of which exists in the desktop capture. Fourth, the footer filter transition of 325 ms fired twice at each size, once with cubic-bezier(0.12, 0, 0.39, 0) and once with cubic-bezier(0.37, 0, 0.63, 1), while sampled footer opacity stayed constant at full strength. Fifth, several observed or stylesheet-measured motions never fired in either capture: the white loading screen and hero fade, any hero movement, the project row hover colour change and preview swap, the navigation underline, and the pooled 150 ms and 200 ms element opacity transitions — so those are built settled or instant, with no invented timing. Timings below are identical on desktop and mobile unless stated.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Header text colour | Load, then page state change | The header wrapper | Text colour transition; fired once shortly after load and again on state change at both sizes | 250 ms | 125 ms on load, 0 ms after | cubic-bezier(0.37, 0, 0.63, 1) | Colour only; one iteration | Measured in rendered capture on both viewports; built |
| Header background border | Page state change | The header background band | Border colour transition on each side of the band | 250 ms | 0 ms | cubic-bezier(0.37, 0, 0.63, 1) | Border colour only; one iteration | Measured in rendered capture on both viewports; built |
| Footer filter | Page state change | The footer | Filter transition, fired twice per capture; sampled opacity constant throughout | 325 ms | 0 ms | cubic-bezier(0.12, 0, 0.39, 0), then cubic-bezier(0.37, 0, 0.63, 1) | Filter only; one iteration | Measured in rendered capture on both viewports; built |
| Announcement bar entrance | Load | The red announcement bar fixed at bottom left | Slides up into place from below its resting position, once | 275 ms | 2500 ms | cubic-bezier(0.5, 1, 0.89, 1) | Transform only; one iteration | Measured in rendered capture on both viewports; built |
| Announcement bar dismissal | Choosing the "[X]" close mark | The red announcement bar | Slides back down out of place | 275 ms | 0 ms | cubic-bezier(0.45, 0, 0.55, 1) | Transform only; one iteration | Measured in rendered capture on desktop; built at both sizes |
| Menu overlay fade | Choosing "Menu" at small widths | The overlay behind the slide-in menu | Opacity rises from fully transparent to fully opaque; sampled across the full range | 300 ms | 0 ms | cubic-bezier(0.37, 0, 0.63, 1) | Opacity only; one iteration | Measured in rendered capture on mobile only; built |
| Menu panel slide | Choosing "Menu" at small widths | The slide-in menu panel | Slides in from the right edge to rest; sampled travelling from roughly 310 px offset to zero at the mobile width | 450 ms | 0 ms | cubic-bezier(0.65, 0, 0.35, 1) | Transform only; one iteration | Measured in rendered capture on mobile only; built |
| Footer clock tick | Continuous | The footer clock reading | Seconds advance once per second, in place, with no other movement | 1000 ms interval | 0 ms | Not recorded | Text only; endless | Observed; built as a live ticking clock |
| Project row hover and preview swap | Hover | A project index row and the centred preview image | Row text turns pale grey to black and the centred preview swaps; observed fast, under half a second, with a quick fade | Not recorded in rendered capture; 250 ms measured stylesheet value for preview media filter | Not recorded | Not recorded | Not recorded | Observed and stylesheet-measured, never recorded firing; built as an instant change |
| Navigation underline | Hover | A navigation word | Hovered word gains an underline; observed fast, under half a second | Not recorded | Not recorded | Not recorded | Not recorded | Observed, timing not recorded; built as an instant underline |
| Load screen and hero fade | Load | A plain white screen with small centred text, then the hero photograph | White screen showed for several seconds, then the hero faded and scaled in over a few seconds | Not recorded | Not recorded | Not recorded | Not recorded | Observed once, never recorded as a timed animation; not built, hero settled and visible |
| Hero movement | Continuous | The hero photograph | Looked still; whether it is a still or a very slow video was not verified, and no animation was recorded on it | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; built as a still placeholder |
| Element opacity, short | State change | An unspecified element | Opacity transition; never recorded running | 150 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| Element opacity, delayed | State change | An unspecified element | Opacity transition after a half-second delay; never recorded running | 200 ms | 500 ms | Not recorded | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| Grid media opacity and filter | State change | A grid media element | Opacity and filter transition; never recorded running | 325 ms | Not recorded | Not recorded | Opacity and filter; one iteration | Measured stylesheet value, not recorded live; not built |

No other motion exists in the build: no parallax, carousel, marquee, counter animation, scroll-driven scaling, image zoom, or page-transition effect. The kinetic character is a still photographic hero, short header and footer transitions, one red bar sliding up after load, a sliding menu at small widths, and a clock ticking in the footer.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the About view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 2392 px tall on desktop and 5445 px tall on mobile, so the index rows stack much taller relative to the viewport at small widths while the hero still opens the page. At the mobile size a "Menu" button appears and opens a slide-in panel from the right over a fading overlay, on the timings in the motion table; no such button or panel was recorded on desktop, where the four navigation words sit inline in the header. The announcement bar, its delayed entrance, the header transitions, and the footer filter transition behaved identically at both sizes. Everything else at small widths is a build decision, kept conservative: the hero placeholder still fills the first viewport with the intro block at its lower right, each project row keeps title left, client centred, and year right on one line where it fits and wraps without overlapping where it does not, the centred preview placeholder stays centred, and the footer items stack in their recorded order. The About view follows the same single-column text arrangement at both sizes. No breakpoint values were recorded, so none are claimed; the menu button simply replaces the inline navigation at small widths.

## What does not exist

- No consent prompt, chat widget, award badge, newsletter form, or pop-up of any kind. The red bar is an announcement about the former studio name, and it is the only fixed overlay on the homepage.
- No shop, product grid, prices, cart, checkout, account, sign-in, or search.
- No project detail pages, case-study layouts, image galleries, or lightboxes; the twelve index rows lead nowhere.
- No team grid, portrait photographs, client logo wall, testimonial, awards list, or press section.
- No contact form, address block, email address, phone number, or social links; the "CONTACT" navigation word is inert and the footer carries no contact details.
- No language switcher behaviour; "EN / FR / NL" is inert text.
- No loading screen, percentage counter, or intro sequence; the hero rests settled from first paint.
- No video, audio, autoplay, or sound toggle; the hero is a still placeholder.
- No further project rows beyond the twelve listed, and no continuation cards standing in for the eight unrecorded rows.
- No text between the beginning and end of the About story paragraph beyond the ellipsis shown.
- No footer links, legal pages, or sitemap.

## Build

Build a single self-contained page with two views: the homepage and the About view, switched by the "ABOUT," navigation word and the wordmark, with the small-width menu offering the same switch. Use only the copy, rows, and labels written in this prompt, exactly as written, including trailing commas in the navigation and the ellipsis in the twelfth project title and the story paragraph. Set all type in a small narrow monospace character, with the named single words in the About view in an italic serif-like character; use no named typeface. Use the single measured hex value for the announcement bar and named colour words or black at partial opacity for everything else, adding no further hex values in styles, shadows, gradients, borders, or placeholder fills. Every photograph is a labelled placeholder box with a flat muted named-colour field. Implement only the motion in the motion table: the header colour and border transitions, the footer filter transition, the announcement bar entrance after its delay and its dismissal, the small-width menu overlay fade and panel slide, the ticking footer clock, and the instant hover underline and instant project row darkening with preview swap. Under reduced motion, settle the bar and panel in place and skip the transitions. Keep the inert navigation words, language codes, "DISCOVER MORE" line, and project rows truly inert, with no invented destinations.

## Verify

Check the finished page against this prompt point by point. Confirm the header wordmark and the four navigation words appear in order with their trailing commas, that only "ABOUT," switches views, and that the wordmark returns home. Confirm the hero placeholder fills the first viewport with the four intro lines overlapping its lower right, settled immediately with no loading screen and no movement. Count the project rows: exactly twelve, in the listed order with the listed clients and years, resting pale grey, darkening instantly on hover while the single centred preview placeholder swaps. Confirm the footer shows the copyright line, the three language codes, and a clock in the stated form ticking every second. Confirm the red announcement bar is absent at first paint, slides up once after its delay with the exact former-name text, and dismisses on its close mark. Open the About view and confirm the five blocks in order — approach, fields, "DISCOVER MORE", expertise list of five, story paragraph with its ellipsis — with the italic serif-like words in place. At a small width, confirm the "Menu" button opens the panel sliding from the right over a fading overlay, and that no menu button appears at desktop width. Search the build for hex values and confirm only the single measured value appears, search for named typefaces and confirm none appears, and confirm no consent prompt, form, shop element, or extra copy exists anywhere.
